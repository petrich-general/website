import * as React from "react"
import { navigate } from "gatsby"
import { Box, Button, Heading, Link, Paragraph } from "theme-ui"
import ProductSearchForm from "./product-search-form"

// The store's public, read-only catalog, served by the POS. What is listed,
// and whether prices and stock show, is set in the POS under
// Back Office -> Website.
const CATALOG_API =
  process.env.GATSBY_CATALOG_API ||
  "https://petrich-general.ohretailstore.com/api/v1"
const PAGE_SIZE = 24

async function fetchItems(q, cursor, signal) {
  const params = new URLSearchParams({ q, limit: PAGE_SIZE })
  if (cursor) params.set("cursor", cursor)
  const response = await fetch(`${CATALOG_API}/items?${params}`, {
    signal,
    // Check back with the server each time, so prices and stock are current.
    cache: "no-cache",
  })
  if (!response.ok) {
    const error = new Error(`Catalog answered ${response.status}`)
    error.status = response.status
    throw error
  }
  return response.json()
}

function stockText({ level, quantity }) {
  if (level === "out_of_stock") return "Out of stock"
  if (level === "low_stock") {
    return quantity == null ? "Low stock" : `Only ${quantity} left`
  }
  return quantity == null ? "In stock" : `${quantity} in stock`
}

function Phone() {
  return (
    <Link href="tel:+15036281626" sx={{ whiteSpace: "nowrap" }}>
      (503) 628-1626
    </Link>
  )
}

function Product({ item }) {
  const photo = item.images[0]
  return (
    <Box
      as="li"
      sx={{
        display: "flex",
        flexDirection: "column",
        padding: 3,
        border: "1px solid",
        borderColor: "light",
      }}
    >
      {photo && (
        <img
          src={photo.thumb_url}
          width={photo.thumb_width}
          height={photo.thumb_height}
          alt=""
          loading="lazy"
          sx={{
            width: "100%",
            height: 160,
            objectFit: "contain",
            marginBottom: 2,
          }}
        />
      )}
      <Box sx={{ marginBottom: 2, overflowWrap: "anywhere" }}>{item.name}</Box>
      <Box sx={{ marginTop: "auto" }}>
        {item.price_display ? (
          <Box sx={{ fontSize: 3, fontWeight: "bold" }}>
            {item.price_display}
          </Box>
        ) : (
          <Box>Price shown in store</Box>
        )}
        {item.stock && (
          <Box
            sx={{
              fontSize: 1,
              color:
                item.stock.level === "out_of_stock" ? "accent" : "secondary",
            }}
          >
            {stockText(item.stock)}
          </Box>
        )}
      </Box>
    </Box>
  )
}

const noResults = { items: [], cursor: null }

export default function ProductSearch({ location }) {
  // The search lives in the address (?q=), so it can be shared and Back works.
  const [query, setQuery] = React.useState("")
  const [results, setResults] = React.useState(noResults)
  // idle, loading, done or error
  const [status, setStatus] = React.useState("idle")
  const [errorCode, setErrorCode] = React.useState(null)
  const request = React.useRef(null)

  const load = React.useCallback(async (q, cursor) => {
    request.current?.abort()
    const controller = new AbortController()
    request.current = controller
    setStatus("loading")
    try {
      const page = await fetchItems(q, cursor, controller.signal)
      if (controller.signal.aborted) return
      setResults(shown => ({
        items: cursor ? [...shown.items, ...page.items] : page.items,
        cursor: page.next_cursor,
      }))
      setStatus("done")
    } catch (error) {
      if (controller.signal.aborted) return
      setErrorCode(error.status)
      setStatus("error")
    }
  }, [])

  React.useEffect(() => {
    const q = (new URLSearchParams(location.search).get("q") || "").trim()
    setQuery(q)
    setResults(noResults)
    if (q) {
      load(q)
    } else {
      setStatus("idle")
    }
    return () => request.current?.abort()
  }, [location.search, load])

  const search = q => {
    if (q === query) {
      setResults(noResults)
      load(q)
    } else {
      navigate(`${location.pathname}?${new URLSearchParams({ q })}`)
    }
  }

  const { items, cursor } = results
  const loading = status === "loading"

  let message = ""
  if (loading) {
    message = "Searching…"
  } else if (status === "done" && items.length > 0) {
    message = cursor
      ? `Showing the first ${items.length} products for “${query}”`
      : `${items.length} ${
          items.length === 1 ? "product" : "products"
        } for “${query}”`
  }

  return (
    <Box sx={{ maxWidth: 1000, padding: 3, fontFamily: "body" }}>
      <ProductSearchForm query={query} onSearch={search} />

      <Paragraph role="status">
        {status === "done" && items.length === 0 ? (
          <>
            Nothing matches “{query}”. Try fewer or different words, or call us
            at <Phone />.
          </>
        ) : (
          message
        )}
      </Paragraph>

      {items.length > 0 && (
        <>
          <Heading as="h2" sx={hidden}>
            Search results
          </Heading>
          <Box
            as="ul"
            sx={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fill, minmax(160px, 1fr))",
              gap: 3,
              listStyle: "none",
              margin: 0,
              padding: 0,
            }}
          >
            {items.map(item => (
              <Product key={item.id} item={item} />
            ))}
          </Box>
        </>
      )}

      {status === "error" && (
        <Box role="alert">
          {errorCode === 400 ? (
            <Paragraph>That search is too long. Try fewer words.</Paragraph>
          ) : (
            <>
              <Paragraph>
                Product search isn’t available right now. Try again in a minute,
                or call us at <Phone />.
              </Paragraph>
              <Button
                type="button"
                sx={{ marginX: 0 }}
                onClick={() => load(query, cursor)}
              >
                Try again
              </Button>
            </>
          )}
        </Box>
      )}

      {cursor && status !== "error" && (
        <Button
          type="button"
          disabled={loading}
          sx={{ marginX: 0, marginTop: 3 }}
          onClick={() => load(query, cursor)}
        >
          Show more
        </Button>
      )}

      {items.length > 0 && (
        <Paragraph sx={{ fontSize: 1 }}>
          Prices and stock change during the day. Call ahead to be sure:{" "}
          <Phone />
        </Paragraph>
      )}
    </Box>
  )
}

const hidden = {
  position: "absolute",
  width: 1,
  height: 1,
  overflow: "hidden",
  clipPath: "inset(50%)",
  whiteSpace: "nowrap",
}
