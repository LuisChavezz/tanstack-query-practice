import { QueryClient, QueryClientProvider } from "@tanstack/react-query"


const queryClient = new QueryClient()

export const TansStackProvider = ({ children }: React.PropsWithChildren) => {
  return (
    <>
      <QueryClientProvider client={ queryClient }>
        { children }
      </QueryClientProvider>
    </>
  )
}
