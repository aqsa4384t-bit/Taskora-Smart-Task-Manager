
// Update URL with current filter, sort and search values
export function updateURLState(filter, sort, search) {
    const params = new URLSearchParams();

    if (filter !== "all") {
        params.set("filter", filter);
    }

    if (sort !== "newest") {
        params.set("sort", sort);
    }

    if (search.trim()) {
        params.set("search", search.trim());
    }

    const queryString = params.toString();

    const newURL = queryString
        ? `${window.location.pathname}?${queryString}`
        : window.location.pathname;

    window.history.replaceState({}, "", newURL);
}

// Read saved values from URL
export function getURLState() {
    const params = new URLSearchParams(window.location.search);

    return {
        filter: params.get("filter") || "all",
        sort: params.get("sort") || "newest",
        search: params.get("search") || ""
    };
}
