import PublicRoutes from "./routes/PublicRotes"
import PrivateRoutes from "./routes/PrivateRoutes"
import { Suspense } from "react"

export const App = () => {
  return (
    <Suspense fallback={'Loading'}>
      <PublicRoutes/>
      {/* <PrivateRoutes/> */}
    </Suspense>
  )
}

export default App
