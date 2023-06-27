import * as React from "react"
import { Heading, Box, Input, Label, Textarea, Button } from "theme-ui"

export default function ContactForm(props) {
  return (
    <div sx={{ padding: "3", borderStyle: "ridge", borderColor: "primary" }}>
      <Heading sx={{ color: "light", paddingBottom: "1" }}>
        What can we help with?
      </Heading>

      <Box
        as="form"
        name="Petrich General Contact Form"
        method="POST"
        data-netlify="true"
        sx={{ margin: "1" }}
      >
        <Input
          type="hidden"
          name="subject"
          value="New lead from %{formName} (%{submissionId})"
        />
        <input type="hidden" name="form-name" value="Petrich General Contact Form" />
        <div>
          <Label>Your Name:</Label>
          <Input type="name" name="name" />
        </div>
        <div>
          <Label>Your Email:</Label>
          <Input type="email" name="email" />
        </div>
        <div>
          <Label>Message:</Label>
          <Textarea name="message" />
        </div>
        <Button type="submit">Send</Button>
      </Box>
      <br clear="all" />
    </div>
  )
}
