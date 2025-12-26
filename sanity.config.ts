import { defineConfig, definePlugin } from "sanity";
import { structureTool } from "sanity/structure";
import { visionTool } from "@sanity/vision";
import { schemaTypes } from "./sanity/schemas";
import { LeadsManagerTool } from "./sanity/tools/leads-manager";
import { PreviewPane } from "./sanity/components/preview-pane";
import { UsersIcon } from "@sanity/icons";

const projectId = process.env.NEXT_PUBLIC_SANITY_PROJECT_ID || "";
const dataset = process.env.NEXT_PUBLIC_SANITY_DATASET || "production";

// Custom plugin for leads management
const leadsPlugin = definePlugin({
  name: "leads-manager",
  tools: [
    {
      name: "leads",
      title: "Quản lý Leads",
      icon: UsersIcon,
      component: LeadsManagerTool,
    },
  ],
});

export default defineConfig({
  name: "bds-landing",
  title: "BĐS Landing Page CMS",
  projectId,
  dataset,
  basePath: "/nguyen-tran-thien-an-studio",
  plugins: [
    structureTool({
      defaultDocumentNode: (S, { schemaType }) => {
        if (schemaType === "project" || schemaType === "landingPage") {
          return S.document().views([
            S.view.form(),
            S.view.component(PreviewPane).title("Preview"),
          ]);
        }
        return S.document().views([S.view.form()]);
      },
    }),
    visionTool(),
    leadsPlugin(),
  ],
  schema: {
    types: schemaTypes,
  },
});
