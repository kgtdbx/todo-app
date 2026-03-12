import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import App from "./App";

describe("App", () => {
  it("creates, filters, edits, toggles, and deletes tasks", async () => {
    const user = userEvent.setup();
    const confirmSpy = vi.spyOn(window, "confirm").mockReturnValue(true);

    render(<App />);

    const input = screen.getByLabelText(/enter a new task/i);
    await user.type(input, "Buy groceries");
    await user.keyboard("{Enter}");

    expect(screen.getByText("Buy groceries")).toBeInTheDocument();
    expect(screen.getByText("1 item left")).toBeInTheDocument();

    await user.click(screen.getByLabelText(/mark buy groceries as completed/i));

    expect(screen.getByText("0 items left")).toBeInTheDocument();

    await user.click(screen.getByRole("button", { name: "Active" }));
    expect(screen.getByText(/no tasks here yet/i)).toBeInTheDocument();

    await user.click(screen.getByRole("button", { name: "Completed" }));
    expect(screen.getByText("Buy groceries")).toBeInTheDocument();

    await user.click(screen.getByLabelText(/edit buy groceries/i));
    const editInput = screen.getByDisplayValue("Buy groceries");
    await user.clear(editInput);
    await user.type(editInput, "Buy oat milk");
    await user.keyboard("{Enter}");

    expect(screen.getByText("Buy oat milk")).toBeInTheDocument();

    await user.click(screen.getByLabelText(/delete buy oat milk/i));
    expect(confirmSpy).toHaveBeenCalled();
    expect(screen.queryByText("Buy oat milk")).not.toBeInTheDocument();

    confirmSpy.mockRestore();
  });

  it("blocks duplicate task titles", async () => {
    const user = userEvent.setup();

    render(<App />);

    const input = screen.getByLabelText(/enter a new task/i);

    await user.type(input, "Read book");
    await user.click(screen.getByRole("button", { name: "Add" }));

    await user.type(input, "Read book");
    await user.click(screen.getByRole("button", { name: "Add" }));

    expect(screen.getByRole("alert")).toHaveTextContent("That task already exists.");
  });
});
