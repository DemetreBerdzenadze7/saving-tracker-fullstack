import http from "node:http";

const OTP_CODE = "123456";

const users = new Map();
let goals = [];
let deposits = [];
let lastId = 0;

const createId = () => String(++lastId);

const withSaved = (goal) => ({
  ...goal,
  savedAmount: deposits
    .filter((deposit) => deposit.goalId === goal._id)
    .reduce((sum, deposit) => sum + deposit.amount, 0),
});

const handleUsers = (action, body) => {
  const user = users.get(body.email);

  if (action === "sign-up") {
    if (user) return [409, { message: "Email already exists!" }];

    users.set(body.email, { _id: createId(), ...body });
    return [201, { message: "User created!" }];
  }

  if (action === "log-in") {
    if (user?.password !== body.password || !user)
      return [401, { message: "Email or password is incorrect!" }];

    const { _id, name, email } = user;
    return [200, { token: _id, user: { _id, name, email } }];
  }

  if (!user) return [404, { message: "User not found!" }];

  if (action === "reset-password") {
    if (body.otpCode !== OTP_CODE)
      return [400, { message: "Invalid OTP code!" }];

    user.password = body.newPassword;
  }

  return [200, {}];
};

const handleGoals = (method, id, body, userId) => {
  const userGoals = goals.filter((goal) => goal.userId === userId);

  if (!id && method === "GET") return [200, userGoals.map(withSaved)];

  const fields = {
    name: body.name,
    targetAmount: Number(body.targetAmount),
    deadline: body.deadline || null,
  };

  if (!id) {
    const createdAt = new Date().toISOString();
    goals.push({ _id: createId(), userId, createdAt, ...fields });
    return [201, {}];
  }

  const goal = userGoals.find((item) => item._id === id);
  if (!goal) return [404, { message: "Goal not found!" }];

  if (method === "PATCH") Object.assign(goal, fields);
  if (method === "DELETE") {
    goals = goals.filter((item) => item !== goal);
    deposits = deposits.filter((deposit) => deposit.goalId !== id);
  }

  return [200, withSaved(goal)];
};

const handleDeposits = (method, goalId, body, userId) => {
  if (method === "POST") {
    if (!(Number(body.amount) > 0))
      return [400, { message: "Amount must be greater than 0!" }];

    deposits.unshift({
      _id: createId(),
      userId,
      goalId,
      amount: Number(body.amount),
      note: body.note,
      createdAt: new Date().toISOString(),
    });
    return [201, {}];
  }

  return [
    200,
    deposits.filter(
      (deposit) =>
        deposit.userId === userId && (!goalId || deposit.goalId === goalId),
    ),
  ];
};

const handleRequest = (method, url, body, userId) => {
  if (url === "/health") return [200, {}];

  const [, , resource, id] = url.split("/");

  if (resource === "users") return handleUsers(id, body);
  if (!userId) return [401, { message: "Please log in first!" }];
  if (resource === "goals") return handleGoals(method, id, body, userId);
  if (resource === "deposits") return handleDeposits(method, id, body, userId);

  return [404, { message: "Not found!" }];
};

http
  .createServer(async (req, res) => {
    let text = "";
    for await (const chunk of req) text += chunk;

    const userId = req.headers.authorization?.split(" ")[1];
    const [status, data] =
      req.method === "OPTIONS"
        ? [200, {}]
        : handleRequest(
            req.method,
            req.url,
            text ? JSON.parse(text) : {},
            userId,
          );

    res.writeHead(status, {
      "Content-Type": "application/json",
      "Access-Control-Allow-Origin": "*",
      "Access-Control-Allow-Headers": "authorization, content-type",
      "Access-Control-Allow-Methods": "GET, POST, PATCH, DELETE",
    });
    res.end(JSON.stringify(data));
  })
  .listen(8100);
