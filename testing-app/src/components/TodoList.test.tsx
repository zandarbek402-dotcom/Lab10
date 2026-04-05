import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { TodoList } from "./TodoList";

describe("TodoList", () => {

  test("renders empty list", () => {
    render(<TodoList />);
    expect(screen.getByText("Todo List")).toBeInTheDocument();
    expect(screen.getByText("0 todos (0 completed)")).toBeInTheDocument();
  });

  test("adds todo via button", async () => {
    const user = userEvent.setup();
    render(<TodoList />);

    const input = screen.getByTestId("todo-input");
    const button = screen.getByTestId("add-button");

    await user.type(input, "New todo");
    await user.click(button);

    expect(screen.getByText("New todo")).toBeInTheDocument();
  });

  test("adds todo via Enter", async () => {
    const user = userEvent.setup();
    render(<TodoList />);

    const input = screen.getByTestId("todo-input");

    await user.type(input, "Enter todo{Enter}");

    expect(screen.getByText("Enter todo")).toBeInTheDocument();
  });

  test("does not add empty todo", async () => {
    const user = userEvent.setup();
    render(<TodoList />);

    const button = screen.getByTestId("add-button");

    await user.click(button);

    expect(screen.queryAllByTestId("todo-item")).toHaveLength(0);
  });

  test("toggles todo", async () => {
    const user = userEvent.setup();
    render(<TodoList initialTodos={[{ id: 1, text: "Test", completed: false }]} />);

    const checkbox = screen.getByTestId("todo-checkbox");

    await user.click(checkbox);

    const item = screen.getByTestId("todo-item");
    expect(item).toHaveClass("completed");
  });

  test("deletes todo", async () => {
    const user = userEvent.setup();
    render(<TodoList initialTodos={[{ id: 1, text: "Delete me", completed: false }]} />);

    const deleteBtn = screen.getByTestId("delete-button");

    await user.click(deleteBtn);

    expect(screen.queryByText("Delete me")).not.toBeInTheDocument();
  });

  test("updates counter", async () => {
    const user = userEvent.setup();
    render(<TodoList />);

    const input = screen.getByTestId("todo-input");
    const button = screen.getByTestId("add-button");

    await user.type(input, "Todo 1");
    await user.click(button);

    expect(screen.getByTestId("todo-count"))
      .toHaveTextContent("1 todos (0 completed)");
  });

});