import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";

vi.mock("@/services", () => ({ default: () => ({}) }));
vi.mock("next-auth/react", () => ({ useSession: () => ({ data: null }) }));
vi.mock("react-hot-toast", () => ({ default: { success: vi.fn(), error: vi.fn() } }));

import { MeetingModal } from "@/app/(root)/meetings/page";

describe("MeetingModal", () => {
  it("names the icon-only close button for assistive technology", async () => {
    const onClose = vi.fn();
    render(<MeetingModal open onClose={onClose} onSubmit={vi.fn()} saving={false} />);

    const close = screen.getByRole("button", { name: /close/i });
    expect(close.querySelector("span")).toHaveAttribute("aria-hidden", "true");
    await userEvent.click(close);
    expect(onClose).toHaveBeenCalledTimes(1);
  });
});
