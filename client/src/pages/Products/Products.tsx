import { PackagePlus } from "lucide-react";
import { PlaceholderPage } from "../../components/common/PlaceholderPage";
import { PageHeader } from "../../components/common/PageHeader";
import { Button } from "../../components/ui/Button";

export function Products() {
  return (
    <>
      <PageHeader
        title="Products"
        description="Manage your product catalog, sizes, colors, and SKUs."
      >
        <Button>
          <PackagePlus size={16} />
          Add Product
        </Button>
      </PageHeader>

      <PlaceholderPage
        title="Product Management"
        description="Create products, manage variants, and maintain your product catalog."
      />
    </>
  );
}