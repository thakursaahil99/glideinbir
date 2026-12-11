import { requireRole } from "@/server/auth/guards";
import { paymentService } from "@/server/modules/payment/service";
import { withErrorHandling, apiSuccess } from "@/server/lib/api-response";

// Confirms a booking that was paid on WhatsApp.
export const POST = withErrorHandling(
  async (_request: Request, context: { params: Promise<{ id: string }> }) => {
    await requireRole("SUPER_ADMIN", "BOOKING_MANAGER");
    const { id } = await context.params;
    const result = await paymentService.confirmOfflinePayment(id);
    return apiSuccess(result);
  },
);
