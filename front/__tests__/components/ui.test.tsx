import { fireEvent, render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";
import Dropdown from "@/components/ui/Dropdown";
import Modal from "@/components/ui/Modal";

describe("Modal", () => {
  it("shows the title and content", () => {
    render(
      <Modal title="New goal" onClose={vi.fn()}>
        <p>Content</p>
      </Modal>,
    );

    expect(screen.getByRole("dialog", { name: "New goal" })).toBeVisible();
    expect(screen.getByText("Content")).toBeVisible();
  });

  it("closes with the close button", async () => {
    const onClose = vi.fn();
    render(
      <Modal title="New goal" onClose={onClose}>
        <p>Content</p>
      </Modal>,
    );

    await userEvent.click(screen.getByRole("button", { name: "Close" }));

    expect(onClose).toHaveBeenCalledOnce();
  });

  it("closes on outside click but not on inside click", () => {
    const onClose = vi.fn();
    render(
      <Modal title="New goal" onClose={onClose}>
        <p>Content</p>
      </Modal>,
    );

    fireEvent.mouseDown(screen.getByText("Content"));
    expect(onClose).not.toHaveBeenCalled();

    fireEvent.mouseDown(screen.getByRole("dialog"));
    expect(onClose).toHaveBeenCalledOnce();
  });
});

describe("Dropdown", () => {
  const renderDropdown = () => {
    const onChange = vi.fn();
    render(
      <Dropdown
        label="Sort by"
        title="Sort goals"
        icon="/images/icon-sort.svg"
        options={[
          { value: "newest", label: "Newest first" },
          { value: "oldest", label: "Oldest first" },
        ]}
        value="newest"
        onChange={onChange}
      />,
    );

    return onChange;
  };

  it("opens and marks the selected option", async () => {
    renderDropdown();
    const button = screen.getByRole("button", { name: "Sort by" });
    expect(button).toHaveAttribute("aria-expanded", "false");

    await userEvent.click(button);

    expect(button).toHaveAttribute("aria-expanded", "true");
    expect(
      screen.getByRole("button", { name: "Newest first" }),
    ).toHaveAttribute("aria-pressed", "true");
    expect(
      screen.getByRole("button", { name: "Oldest first" }),
    ).toHaveAttribute("aria-pressed", "false");
  });

  it("sends the new value and closes", async () => {
    const onChange = renderDropdown();

    await userEvent.click(screen.getByRole("button", { name: "Sort by" }));
    await userEvent.click(screen.getByRole("button", { name: "Oldest first" }));

    expect(onChange).toHaveBeenCalledWith("oldest");
    expect(screen.queryByText("Oldest first")).not.toBeInTheDocument();
  });

  it("closes with Escape and outside click", async () => {
    renderDropdown();
    const button = screen.getByRole("button", { name: "Sort by" });

    await userEvent.click(button);
    await userEvent.keyboard("{Escape}");
    expect(screen.queryByText("Oldest first")).not.toBeInTheDocument();

    await userEvent.click(button);
    await userEvent.click(document.body);
    expect(screen.queryByText("Oldest first")).not.toBeInTheDocument();
  });
});
