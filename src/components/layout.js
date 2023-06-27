import * as React from "react"
import Header from "./header"
import { Heading } from "theme-ui"
import FooterComponent from "./footer"

export default function Layout(props) {
  const heading = props.heading ? (
    <Heading
      sx={{
        fontSize: 48,
        paddingTop: ".2em",
        paddingLeft: ".5em",
        backgroundColor: "background",
        color: "secondary",
      }}
    >
      {props.heading}
    </Heading>
  ) : (
    <div></div>
  )

  return (
    <main>
      <Header></Header>
      {heading}
      {props.children}
      <br clear="all" />
      <FooterComponent />
    </main>
  )
}
