import * as React from "react"
import Layout from "../components/layout"
import { Paragraph } from "theme-ui"
import Seo from "../components/seo"
import { StaticImage } from "gatsby-plugin-image"

export default function AboutPage(data) {
  return (
    <Layout heading="Petrich's History">
      <div sx={{ maxWidth: "1000px", padding: "2" }}>
        <StaticImage
          src="../images/bud-pumps-gas.jpg"
          sx={{ width: "500px", float: "right", margin: '2' }}
        />
        <Paragraph>
          Original store established in 1895, the store now known as Petrich’s
          has been through many family hands. Most recently Bud, Marcelle, and
          Tom Petrich, and now owned by Pat Moore. Get a copy of “Scholls Ferry
          Tales” by the Scholls Women’s Club, or “The North Store” by Dorothy
          Jensen to find out more.
        </Paragraph>
        <Paragraph>
          The store burned in 1994 and the community rallied around Tom Petrich
          to get it rebuilt as it is now. Tom can still be found minding the
          store in the evenings late in the week.
        </Paragraph>
      </div>
    </Layout>
  )
}

export const Head = () => <Seo title="About Us" />
