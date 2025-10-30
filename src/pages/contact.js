import * as React from "react"
import Layout from "../components/layout"
import { Grid, Box, Heading, Paragraph } from "theme-ui"
import Seo from "../components/seo"
import { FaClock, FaMapMarkerAlt, FaPhone } from "react-icons/fa"

export default function ContactPage(data) {
  return (
    <Layout heading="Contact Us">
      <div sx={{ padding: "2" }}>
        <Grid width={[500, 600, null]}>
          <Box>
            <iframe
              title="gmaps"
              style={{ float: "left", border: "0" }}
              width="600"
              height="450"
              loading="lazy"
              allowfullscreen
              src="https://www.google.com/maps/embed/v1/place?q=place_id:ChIJcdDpyKMTlVQRUCZtp-Y6lcI&key=AIzaSyB-7vPmg0_pvLQ54VD3ewL_cvRgkwgwyPo"
            ></iframe>
          </Box>
          <Box>
            <Heading>
              <FaPhone /> Phone
            </Heading>
            <Paragraph>(503) 628-1626</Paragraph>
            <Heading>
              <FaMapMarkerAlt /> Address
            </Heading>
            <Paragraph>
              23915 SW Scholls Ferry Rd<br />Hillsboro, OR 97123
            </Paragraph>
            <div>
              <Heading>
                <FaClock /> Hours
              </Heading>
              <Paragraph>Mon - Sat: 8am - 7pm</Paragraph>
              <Paragraph>Sun: 9am - 6pm</Paragraph>

              <Paragraph>New Years Day: Closed</Paragraph>
              <Paragraph>Easter: 10am – 2pm</Paragraph>
              <Paragraph>Memorial Day: 10am – 2pm</Paragraph>
              <Paragraph>July 4th: 10am – 4pm</Paragraph>
              <Paragraph>Labor Day: 10am – 2pm</Paragraph>
              <Paragraph>Thanksgiving: 9am - 12pm</Paragraph>
              <Paragraph>Christmas Eve: 8am – 6pm</Paragraph>
              <Paragraph>Christmas Day: Closed</Paragraph>
              <Paragraph>New Years Eve: 8am - 6pm</Paragraph>
            </div>
          </Box>
          <Box></Box>
          <Box></Box>
        </Grid>
      </div>
    </Layout>
  )
}

export const Head = () => <Seo title="Contact Us" />
