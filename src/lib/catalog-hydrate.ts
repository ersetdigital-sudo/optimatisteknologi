import { CATALOGS } from "@/data/products";
import { getCatalog, type CatalogMethod, type CatalogService } from "@/lib/db/server";
import type { WebBrand } from "@/lib/db/types";
import type { ProductCatalog } from "@/types";

const SERVICE_CATALOG_KEY: Record<string, string> = {
  pulsa: "pulsa",
  "paket-data": "pulsa",
  ewallet: "ewallet",
  game: "game",
  "token-pln": "pln",
  bpjs: "bpjs",
};

function hydrateCatalog(
  catalog: ProductCatalog,
  dbService: CatalogService | undefined,
): ProductCatalog {
  if (!dbService) return { ...catalog, groups: [] };

  const byName = new Map(dbService.products.map((product) => [product.nama, product]));
  const groups = catalog.groups
    .map((group) => ({
      ...group,
      items: group.items.flatMap((item) => {
        const dbProduct = byName.get(`${group.name} · ${item.name}`);
        return dbProduct ? [{ ...item, price: dbProduct.hargaJual, dbId: dbProduct.id }] : [];
      }),
    }))
    .filter((group) => group.items.length > 0);

  return { ...catalog, dbServiceId: dbService.dbId, groups };
}

export type Storefront = {
  catalogs: Record<string, ProductCatalog>;
  methods: CatalogMethod[];
  brand: WebBrand | null;
};

export async function getStorefront(): Promise<Storefront> {
  const result = await getCatalog();
  const data = result.data;
  if (!data) {
    return { catalogs: CATALOGS, methods: [], brand: null };
  }

  const bySlug = new Map(data.services.map((service) => [service.slug, service]));
  const catalogs = Object.fromEntries(
    Object.keys(CATALOGS).map((key) => [
      key,
      hydrateCatalog(CATALOGS[key], bySlug.get(key)),
    ]),
  );

  return { catalogs, methods: data.methods, brand: data.brand };
}

export async function getHydratedCatalog(key: string) {
  const storefront = await getStorefront();
  return {
    catalog: storefront.catalogs[key] ?? null,
    methods: storefront.methods,
    brand: storefront.brand,
  };
}
