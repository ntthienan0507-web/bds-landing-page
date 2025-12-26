"use client";

import { useEffect, useState } from "react";
import { Card, Flex, Text, Button, Spinner } from "@sanity/ui";
import { RefreshCwIcon, ExternalLinkIcon } from "lucide-react";

const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000";

interface PreviewDocument {
  _type: string;
  slug?: { current?: string };
}

interface PreviewPaneProps {
  document: {
    displayed: PreviewDocument | null;
  };
}

function getPreviewUrl(docType: string, slug: string | undefined): string | null {
  if (!slug) return null;
  if (docType === "project") return `${baseUrl}/du-an/${slug}`;
  if (docType === "landingPage") return `${baseUrl}/lp/${slug}`;
  return null;
}

export function PreviewPane(props: PreviewPaneProps) {
  const doc = props.document.displayed;
  const docType = doc?._type || "";
  const slug = doc?.slug?.current;
  const [key, setKey] = useState(0);
  const [loading, setLoading] = useState(true);

  const previewUrl = getPreviewUrl(docType, slug);

  useEffect(() => {
    setLoading(true);
  }, [key]);

  if (!slug) {
    return (
      <Card padding={4} tone="caution">
        <Flex align="center" justify="center" style={{ minHeight: 400 }}>
          <Text>Vui lòng nhập Slug để xem preview</Text>
        </Flex>
      </Card>
    );
  }

  if (!previewUrl) {
    return (
      <Card padding={4} tone="critical">
        <Flex align="center" justify="center" style={{ minHeight: 400 }}>
          <Text>Không thể tạo preview URL</Text>
        </Flex>
      </Card>
    );
  }

  return (
    <Flex direction="column" style={{ height: "100%" }}>
      {/* Toolbar */}
      <Card padding={2} borderBottom>
        <Flex align="center" gap={2}>
          <Button
            icon={RefreshCwIcon}
            mode="ghost"
            onClick={() => setKey((k) => k + 1)}
            text="Refresh"
            fontSize={1}
          />
          <Button
            icon={ExternalLinkIcon}
            mode="ghost"
            as="a"
            href={previewUrl}
            target="_blank"
            text="Mở tab mới"
            fontSize={1}
          />
          <Flex flex={1} />
          <Text size={1} muted>
            {previewUrl}
          </Text>
        </Flex>
      </Card>

      {/* Iframe */}
      <Flex flex={1} style={{ position: "relative", minHeight: 0 }}>
        {loading && (
          <Flex
            align="center"
            justify="center"
            style={{
              position: "absolute",
              inset: 0,
              background: "var(--card-bg-color)",
              zIndex: 1,
            }}
          >
            <Spinner muted />
          </Flex>
        )}
        <iframe
          key={key}
          src={previewUrl}
          style={{
            width: "100%",
            height: "100%",
            border: "none",
          }}
          onLoad={() => setLoading(false)}
        />
      </Flex>
    </Flex>
  );
}
