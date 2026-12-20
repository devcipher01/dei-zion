export type BlogSource = {
  name: string;
  url: string;
};

export type BlogPost = {
  id: string;
  title: string;
  url: string;
  published: string;
  summary: string;
  image?: string;
  source: string;
};

type BloggerText = { $t: string };

type BloggerLink = {
  rel: string;
  type?: string;
  href: string;
};

type BloggerEntry = {
  id?: BloggerText;
  title?: BloggerText;
  published?: BloggerText;
  content?: BloggerText;
  summary?: BloggerText;
  link?: BloggerLink[];
  media$thumbnail?: { url?: string };
};

type BloggerFeedResponse = {
  feed?: {
    entry?: BloggerEntry[];
  };
};

export const BLOG_SOURCES: BlogSource[] = [
  {
    name: "Dei-Zion Kingdom Education Group",
    url: "https://dei-zionkingdomunivedu-group.blogspot.com",
  },
  {
    name: "Dei-Zion Kingdom Treasureland Ministries",
    url: "https://dei-zionkingdom-tlandministries.blogspot.com",
  },
  {
    name: "Dei-Zion Global Incorporated",
    url: "https://global-incorporsted.blogspot.com",
  },
  {
    name: "Rhema City Education Commission",
    url: "https://rhemacity-educomm.blogspot.com",
  },
  {
    name: "Dei-Zion Kingdom Treasureland Ministries Inc.",
    url: "https://dei-zionkingdom-tlandministriesinc.blogspot.com",
  },
  {
    name: "ACHEITS Global Incorporated",
    url: "https://acheitsglobal-incorporated.blogspot.com",
  },
  {
    name: "ACHEITS and DACHETS Global Commission Complex",
    url: "https://acheitsandachetsglobal-commission.blogspot.com",
  },
  {
    name: "Dei-Zion Kingdom Associated Institutes and University Seminaries Group",
    url: "https://dei-zionkingdominstitutes-seminaries.blogspot.com",
  },
  {
    name: "Dei-Zion Kingdom Treasureland Complex Services",
    url: "https://dei-zionkingdom-tland.blogspot.com",
  },
  {
    name: "Dei-Zion Missionary Education Foundation",
    url: "https://dei-zionuniveducation.blogspot.com",
  },
  {
    name: "Rhema City Institute and Seminary",
    url: "https://rhemacity-institute-seminary.blogspot.com",
  },
  {
    name: "Dei-Zion Treasureland University Seminaries and Ministries Commission",
    url: "https://dei-zionuseminaries-comm.blogspot.com",
  },
  {
    name: "DACHETS Global Commission",
    url: "https://dachetsglobal-commission.blogspot.com",
  },
  {
    name: "Dei-Zion Kingdom University Education",
    url: "https://deizionuniveducation.blogspot.com",
  },
  {
    name: "Dei-Zion Kingdom University Seminary",
    url: "https://dei-zionuseminary.blogspot.com",
  },
  {
    name: "Dei-Zion Kingdom University Seminary",
    url: "https://dei-zionkingdomuseminary.blogspot.com",
  },
  {
    name: "Dei-Zion Kingdom Institute and University Seminary",
    url: "https://deizionkingdomu.blogspot.com",
  },
  {
    name: "Dei-Zion Kingdom Institute and International Seminary",
    url: "https://dei-zionkingdom-seminaryltd.blogspot.com",
  },
  {
    name: "Dei-Zion Kingdom Global Academy and Bishopric Seminary",
    url: "https://dei-zionkingdom-bishopricseminary.blogspot.com",
  },
  {
    name: "Dei-Zion Kingdom Global Institute and Theological Seminary",
    url: "https://dei-zionkingdom-theologicalseminary.blogspot.com",
  },
  {
    name: "Dei-Zion Kingdom of Heaven Academy and University Seminary",
    url: "https://dei-zionkingdomu-seminary.blogspot.com",
  },
  {
    name: "Dei-Zion Kingdom Worldwide Evangelistic Outreach Ministries",
    url: "https://dei-zionkingdoministries.blogspot.com",
  },
  {
    name: "Dei-Zion Kingdom Treasureland Altar Worldwide",
    url: "https://dei-zionkingdom-tlandaltar.blogspot.com",
  },
  {
    name: "Dei-Zion Kingdom of Yahweh-Elohim Church Ministries",
    url: "https://dei-zionkingdom-churchministries.blogspot.com",
  },
  {
    name: "Dei-Zion Kingdom Church Ministries International",
    url: "https://dei-zionchurchministriesinternational.blogspot.com",
  },
];

export const DOCUMENT_UPDATES_SOURCE: BlogSource = {
  name: "Dei-Zion Document Updates",
  url: "https://dei-zionupdates-comm.blogspot.com",
};

let callbackSequence = 0;

function getText(value?: BloggerText) {
  return value?.$t?.trim() ?? "";
}

function plainText(html: string) {
  const document = new DOMParser().parseFromString(html, "text/html");
  document.querySelectorAll("script, style, noscript").forEach((node) => node.remove());
  return (document.body.textContent ?? "").replace(/\s+/g, " ").trim();
}

function getImage(entry: BloggerEntry) {
  const thumbnail = entry.media$thumbnail?.url;
  if (thumbnail) return thumbnail.replace("/s72-c/", "/w640-h360/");

  const html = getText(entry.content) || getText(entry.summary);
  const image = new DOMParser()
    .parseFromString(html, "text/html")
    .querySelector("img[src]")?.getAttribute("src");

  return image?.startsWith("https://") ? image : undefined;
}

function parseEntry(entry: BloggerEntry, source: BlogSource): BlogPost | undefined {
  const id = getText(entry.id);
  const title = getText(entry.title);
  const published = getText(entry.published);
  const url = entry.link?.find((link) => link.rel === "alternate" && link.type === "text/html")?.href;
  const rawSummary = getText(entry.summary) || getText(entry.content);

  if (
    !id
    || !title
    || !published
    || !Number.isFinite(Date.parse(published))
    || !url?.startsWith(`${source.url}/`)
  ) {
    return undefined;
  }

  const text = plainText(rawSummary);
  const summary = text.length > 280 ? `${text.slice(0, 277).trimEnd()}...` : text;

  return {
    id,
    title,
    url,
    published,
    summary,
    image: getImage(entry),
    source: source.name,
  };
}

function loadFeed(source: BlogSource): Promise<BlogPost[]> {
  return new Promise((resolve, reject) => {
    const callbackName = `deiZionBlogFeed${Date.now()}${callbackSequence++}`;
    const script = document.createElement("script");
    const endpoint = new URL("/feeds/posts/default", source.url);
    endpoint.searchParams.set("alt", "json-in-script");
    endpoint.searchParams.set("callback", callbackName);
    endpoint.searchParams.set("max-results", "10");

    const cleanup = () => {
      window.clearTimeout(timeoutId);
      script.remove();
      Reflect.deleteProperty(window, callbackName);
    };
    const timeoutId = window.setTimeout(() => {
      cleanup();
      reject(new Error(`Timed out loading posts from ${source.name}.`));
    }, 8000);

    Object.defineProperty(window, callbackName, {
      configurable: true,
      value: (response: BloggerFeedResponse) => {
        cleanup();
        resolve((response.feed?.entry ?? [])
          .map((entry) => parseEntry(entry, source))
          .filter((entry): entry is BlogPost => entry !== undefined));
      },
    });

    script.async = true;
    script.src = endpoint.toString();
    script.onerror = () => {
      cleanup();
      reject(new Error(`Unable to load posts from ${source.name}.`));
    };
    document.head.append(script);
  });
}

export function loadBlogPosts(source: BlogSource) {
  return loadFeed(source);
}

export async function loadLatestBlogPosts() {
  const results = await Promise.allSettled(BLOG_SOURCES.map(loadFeed));
  const posts: BlogPost[] = [];
  const errors: string[] = [];

  results.forEach((result, index) => {
    if (result.status === "fulfilled") {
      posts.push(...result.value);
    } else {
      errors.push(result.reason instanceof Error
        ? result.reason.message
        : `Unable to load posts from ${BLOG_SOURCES[index].name}.`);
    }
  });

  posts.sort((a, b) => Date.parse(b.published) - Date.parse(a.published));
  return { posts, errors };
}
