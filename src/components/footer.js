import * as React from "react";
import { Paragraph } from "theme-ui";

export default function FooterComponent(props) {
  
  return (
    <footer
      sx={{
        padding: 4,
        color: "background",
        backgroundColor: "light",
      }}
    >
      <Paragraph variant="footer">
      </Paragraph>
      {props.children}
    </footer>
  );
}
