import * as React from "react"
import { Box, Button, Input, Label } from "theme-ui"

// Used on the home page and the products page. onSearch gets the trimmed
// search; without JavaScript the form still opens the products page.
export default function ProductSearchForm({ query = "", onSearch }) {
  const [text, setText] = React.useState(query)
  React.useEffect(() => setText(query), [query])

  const submit = event => {
    event.preventDefault()
    const q = text.trim()
    if (q) onSearch(q)
  }

  return (
    <Box as="form" role="search" action="/products/" onSubmit={submit}>
      <Label htmlFor="product-search">Find a product by name or barcode</Label>
      <Box
        sx={{
          display: "flex",
          flexWrap: "wrap",
          alignItems: "center",
          columnGap: 2,
        }}
      >
        <Input
          id="product-search"
          name="q"
          type="search"
          maxLength={100}
          value={text}
          onChange={event => setText(event.target.value)}
          sx={{ maxWidth: "100%", marginX: 0 }}
        />
        <Button type="submit" sx={{ marginX: 0 }}>
          Search
        </Button>
      </Box>
    </Box>
  )
}
