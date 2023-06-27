import * as React from "react"
import { Paragraph } from "theme-ui"
import Seo from "../components/seo"
import Layout from "../components/layout"

const NotFoundPage = () => {
  return (
    <Layout heading="Page Not Found :-(">
      <div sx={{ maxWidth: "700px", padding: "3" }}>
      <Paragraph>
        Try the links above, or tell Brian (beard, no hat) what page is broken.
      </Paragraph>
      </div>
    </Layout>
  )
}

export default NotFoundPage

export const Head = () => <Seo title="Page Not Found" />