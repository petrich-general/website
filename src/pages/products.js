import * as React from "react"
import Layout from "../components/layout"
import ProductSearch from "../components/product-search"
import Seo from "../components/seo"

export default function ProductsPage({ location }) {
  return (
    <Layout heading="Find a Product">
      <ProductSearch location={location} />
    </Layout>
  )
}

export const Head = () => (
  <Seo
    title="Find a Product"
    description="Search what’s on the shelves at Petrich General Store."
  />
)
