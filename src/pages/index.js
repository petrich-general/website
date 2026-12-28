import * as React from "react"
import { graphql, navigate } from "gatsby"
import Layout from "../components/layout"
import ProductSearchForm from "../components/product-search-form"
import { Paragraph } from "theme-ui"
import Seo from "../components/seo"
import Gallery from "@browniebroke/gatsby-image-gallery"

const IndexPage = ({ data }) => {
  const images = data.allFile.edges.map(({ node }) => node.childImageSharp)

  return (
    <Layout heading="Petrich's General Store">
      <div sx={{ maxWidth: "700px", padding: "3" }}>
        <ProductSearchForm
          onSearch={q => navigate(`/products/?${new URLSearchParams({ q })}`)}
        />
        <Paragraph>
          We have beer, wine, soda, sparkling water, sports drinks, chips,
          crackers, pre-made sandwiches, burritos, frozen foods, ice cream,
          bread, donuts, cookies, canned goods, noodle cups, baking ingredients,
          cleaning supplies, and that piece of hardware (plumbing, electrical,
          fasteners, garden, etc.) that you forgot while you were in town.
        </Paragraph>
        <Paragraph>
          Oh, and feed for your chickens, horses, dogs, cats, birds, llamas, and
          alpacas. And gas. Just regular 87 with ethanol. And 2-cycle stuff inside near the hand tools, drill bits, cargo straps, DEF, Engine Oil, fluids, fuses, spray paint, brushes, steel wool...
        </Paragraph>
        <Paragraph>
          Drop by sometime and see for yourself!
        </Paragraph>

        <Gallery images={images} />
      </div>
    </Layout>
  )
}

export const pageQuery = graphql`
  query ImagesForGallery {
    allFile(filter: { relativeDirectory: { eq: "gallery" } }) {
      edges {
        node {
          childImageSharp {
            thumb: gatsbyImageData(
              width: 405
              height: 270
              placeholder: BLURRED
            )
            full: gatsbyImageData(layout: FULL_WIDTH)
          }
        }
      }
    }
  }
`

export default IndexPage

export const Head = () => <Seo title="Home" />
