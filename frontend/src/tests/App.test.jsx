//npm install -D vitest jsdom @testing-library/react @testing-library/jest-dom"test": "vitest run"

//npm install -D @testing-library/user-event


import { render, screen, waitFor } from "@testing-library/react";
import { describe, test, expect, vi, beforeEach } from "vitest";
import userEvent from "@testing-library/user-event";
import App from "../App";

// Simuler les fonctions qui communiquent avec le Backend
vi.mock("../services/taskService", () => ({
  getTasks: vi.fn(),
  createTask: vi.fn(),
  updateTask: vi.fn(),
  deleteTask: vi.fn()
}));

// Simuler les composants secondaires
vi.mock("../components/Calendar", () => ({
  default: () => <div>Calendar Component</div>
}));

vi.mock("../components/parametre", () => ({
  default: () => <div>Settings Component</div>
}));

import { getTasks } from "../services/taskService";

// Données fictives utilisées pendant les tests
const mockTasks = [
  {
    id: 1,
    title: "Prepare DevOps project",
    description: "Configure Docker",
    status: "TODO",
    priority: "HIGH",
    due_date: null
  },
  {
    id: 2,
    title: "Create React interface",
    description: "Develop frontend",
    status: "IN_PROGRESS",
    priority: "MEDIUM",
    due_date: null
  },
  {
    id: 3,
    title: "Test backend API",
    description: "Run Jest tests",
    status: "DONE",
    priority: "LOW",
    due_date: null
  }
];

beforeEach(() => {
  vi.clearAllMocks();
  getTasks.mockResolvedValue(mockTasks);
});

describe("TaskFlow Frontend Tests", () => {

  // Test 1 : vérifier l'affichage du Dashboard
  test("should display the Dashboard", async () => {
    render(<App />);

    expect(
      screen.getByRole("heading", { name: "Dashboard" })
    ).toBeInTheDocument();
  });

  // Test 2 : vérifier les statistiques
  test("should display correct task statistics", async () => {
    render(<App />);

    await waitFor(() => {
      expect(screen.getByText("Total Tasks")).toBeInTheDocument();
      expect(screen.getByText("To Do")).toBeInTheDocument();
      expect(screen.getByText("In Progress")).toBeInTheDocument();
      expect(screen.getByText("Completed")).toBeInTheDocument();
    });

    expect(getTasks).toHaveBeenCalledTimes(1);
  });

  // Test 3 : vérifier l'affichage des tâches
  test("should display tasks returned by the Backend", async () => {
    render(<App />);

    expect(
      await screen.findByText("Prepare DevOps project")
    ).toBeInTheDocument();

    expect(
      screen.getByText("Create React interface")
    ).toBeInTheDocument();

    expect(
      screen.getByText("Test backend API")
    ).toBeInTheDocument();
  });

  // Test 4 : vérifier l'ouverture du formulaire
  test("should open the Add Task form", async () => {
    const user = userEvent.setup();

    render(<App />);

    await user.click(
      screen.getByRole("button", { name: /Add Task/i })
    );

    expect(
      screen.getByRole("heading", { name: "Create New Task" })
    ).toBeInTheDocument();
  });

});
