import { render, screen } from "@testing-library/react";
import { describe, it, expect } from "vitest";
import { SalesChart } from "../components/SalesChart";

const sampleData = [
  { region: "West", total_sales: 725000 },
  { region: "East", total_sales: 678000 },
];

describe("SalesChart", () => {
  it("renders chart title", () => {
    render(
      <SalesChart
        title="Sales by Region"
        data={sampleData}
        xKey="region"
        yKey="total_sales"
        color="#2563eb"
        formatter={(n) => `$${n}`}
      />
    );
    expect(screen.getByText("Sales by Region")).toBeInTheDocument();
  });
});
