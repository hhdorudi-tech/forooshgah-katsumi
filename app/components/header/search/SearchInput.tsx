
"use client";

import { useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";

import { Input } from "@/components/ui/input";

import { Search, X } from "lucide-react";

import { searchProducts } from "@/actions/user/search";
import type { SearchProduct } from "@/actions/user/search";

import SearchResults from "./SearchResults";

const SearchInput = () => {
  const router = useRouter();

  const wrapperRef = useRef<HTMLDivElement>(null);

  const [query, setQuery] = useState("");
  const [products, setProducts] = useState<SearchProduct[]>([]);

  const [loading, setLoading] = useState(false);
  const [isOpen, setIsOpen] = useState(false);

  const [activeIndex, setActiveIndex] = useState(-1);

  // Debounce Search
  useEffect(() => {
    const search = query.trim();

    if (search.length < 2) {
      setProducts([]);
      setLoading(false);
      return;
    }

    setLoading(true);

    let cancelled = false;

    const timeout = setTimeout(async () => {
      try {
        const results = await searchProducts(search);

        if (!cancelled) {
          setProducts(results);
        }
      } catch (error) {
        console.error("Search error:", error);

        if (!cancelled) {
          setProducts([]);
        }
      } finally {
        if (!cancelled) {
          setLoading(false);
        }
      }
    }, 450);

    return () => {
      cancelled = true;
      clearTimeout(timeout);
    };
  }, [query]);

  // Close on outside click
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        wrapperRef.current &&
        !wrapperRef.current.contains(event.target as Node)
      ) {
        setIsOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);

    return () => {
      document.removeEventListener(
        "mousedown",
        handleClickOutside,
      );
    };
  }, []);

  const handleChange = (value: string) => {
    setQuery(value);
    setProducts([]);
    setActiveIndex(-1);

    setIsOpen(value.trim().length >= 2);
  };

  const handleClear = () => {
    setQuery("");
    setProducts([]);
    setLoading(false);
    setActiveIndex(-1);
    setIsOpen(false);
  };

  // Keyboard navigation
  const handleKeyDown = (
    event: React.KeyboardEvent<HTMLInputElement>,
  ) => {
    if (event.key === "Escape") {
      setIsOpen(false);
      setActiveIndex(-1);
      return;
    }

    if (event.key === "ArrowDown" && products.length > 0) {
      event.preventDefault();

      setIsOpen(true);

      setActiveIndex((current) =>
        Math.min(current + 1, products.length - 1),
      );
    }

    if (event.key === "ArrowUp" && products.length > 0) {
      event.preventDefault();

      setActiveIndex((current) =>
        Math.max(current - 1, 0),
      );
    }

    if (event.key === "Enter" && query.trim().length >= 2) {
      event.preventDefault();

      if (activeIndex >= 0 && products[activeIndex]) {
        router.push(
          `/products/${products[activeIndex].slug}`,
        );
      } else {
        router.push(
          `/products?search=${encodeURIComponent(query.trim())}`,
        );
      }

      setIsOpen(false);
    }
  };

  return (
    <div
      ref={wrapperRef}
      className="relative flex max-w-2xl flex-1 items-center justify-center rounded-full border px-2 py-1 md:rounded-md"
    >
      <Input
        type="text"
        value={query}
        onChange={(event) => handleChange(event.target.value)}
        onFocus={() => {
          if (query.trim().length >= 2) {
            setIsOpen(true);
          }
        }}
        onKeyDown={handleKeyDown}
        autoComplete="off"
        placeholder="جستجو در کاتسومی..."
        aria-label="جستجوی محصولات"
        aria-expanded={isOpen}
        aria-controls="search-results"
        role="combobox"
        aria-autocomplete="list"
        dir="rtl"
        className="w-full max-w-2xl rounded-none border-none bg-background! outline-none ring-0 placeholder:text-sm placeholder:text-rose-800 focus:border-none focus:outline-none focus:ring-0 focus-visible:outline-none focus-visible:ring-0"
      />

      {query ? (
        <button
          type="button"
          onClick={handleClear}
          aria-label="پاک کردن جستجو"
          className="flex size-8 shrink-0 items-center justify-center rounded-full text-muted-foreground transition-colors hover:bg-muted"
        >
          <X className="size-4" />
        </button>
      ) : (
        <Search className="size-5 shrink-0 text-rose-800" />
      )}

      {isOpen && query.trim().length >= 2 && (
        <div id="search-results">
          <SearchResults
            query={query.trim()}
            products={products}
            loading={loading}
            onClose={() => setIsOpen(false)}
            activeIndex={activeIndex}
          />
        </div>
      )}
    </div>
  );
};

export default SearchInput;
