// import { useMutation, useQueryClient } from "@tanstack/react-query";
// import { postRequest } from "@/lib/api";
// import { queryKeys } from "@/lib/react-query";
// import { OrderConfirmation, OrderPayload } from "@/types/order";

// async function submitOrder(payload: OrderPayload) {
//   return postRequest<OrderPayload, OrderConfirmation>("/orders", payload);
// }

// export function useCreateOrderMutation() {
//   const queryClient = useQueryClient();

//   return useMutation({
//     mutationFn: submitOrder,
//     onSuccess: () => {
//       queryClient.invalidateQueries({ queryKey: queryKeys.products });
//     },
//   });
// }

