"use client";

import { useState, useEffect, useCallback } from "react";
import { Card, Stack, Text, Button, Select, Flex, Box, Spinner } from "@sanity/ui";
import { DownloadIcon, SearchIcon } from "@sanity/icons";

interface Lead {
  id: string;
  name: string;
  phone: string;
  email: string | null;
  project: string;
  source: string;
  status: string;
  zone: string | null;
  budget: string | null;
  propertyType: string | null;
  needsLoan: boolean | null;
  purchaseTimeline: string | null;
  createdAt: string;
}

export function LeadsManagerTool() {
  const [leads, setLeads] = useState<Lead[]>([]);
  const [loading, setLoading] = useState(true);
  const [projectFilter, setProjectFilter] = useState("");
  const [sourceFilter, setSourceFilter] = useState("");
  const [projects, setProjects] = useState<string[]>([]);

  const fetchLeads = useCallback(async () => {
    setLoading(true);
    try {
      const params = new URLSearchParams();
      if (projectFilter) params.set("project", projectFilter);
      if (sourceFilter) params.set("source", sourceFilter);

      const res = await fetch(`/api/leads?${params.toString()}`);
      const data = await res.json();
      setLeads(data.leads || []);

      // Extract unique projects
      const uniqueProjects = [...new Set(data.leads?.map((l: Lead) => l.project) || [])];
      setProjects(uniqueProjects as string[]);
    } catch (error) {
      console.error("Error fetching leads:", error);
    } finally {
      setLoading(false);
    }
  }, [projectFilter, sourceFilter]);

  useEffect(() => {
    fetchLeads();
  }, [fetchLeads]);

  const exportToCSV = () => {
    const headers = [
      "ID", "Tên", "SĐT", "Email", "Dự án", "Nguồn", "Trạng thái",
      "Phân khu", "Tài chính", "Loại hình", "Cần vay", "Thời gian mua", "Ngày tạo"
    ];

    const rows = leads.map(lead => [
      lead.id,
      lead.name,
      lead.phone,
      lead.email || "",
      lead.project,
      lead.source,
      lead.status,
      lead.zone || "",
      lead.budget || "",
      lead.propertyType || "",
      lead.needsLoan === null ? "" : lead.needsLoan ? "Có" : "Không",
      lead.purchaseTimeline || "",
      new Date(lead.createdAt).toLocaleString("vi-VN"),
    ]);

    const csvContent = [
      headers.join(","),
      ...rows.map(row => row.map(cell => `"${String(cell).replace(/"/g, '""')}"`).join(","))
    ].join("\n");

    const blob = new Blob(["\ufeff" + csvContent], { type: "text/csv;charset=utf-8;" });
    const link = document.createElement("a");
    link.href = URL.createObjectURL(blob);
    link.download = `leads-${projectFilter || "all"}-${new Date().toISOString().split("T")[0]}.csv`;
    link.click();
  };

  return (
    <Card padding={4}>
      <Stack space={4}>
        <Text size={4} weight="bold">
          Quản lý Leads ({leads.length})
        </Text>

        <Flex gap={3} wrap="wrap">
          <Box flex={1} style={{ minWidth: 200 }}>
            <Select
              value={projectFilter}
              onChange={(e: React.ChangeEvent<HTMLSelectElement>) => setProjectFilter(e.currentTarget.value)}
            >
              <option value="">Tất cả dự án</option>
              {projects.map((p) => (
                <option key={p} value={p}>{p}</option>
              ))}
            </Select>
          </Box>

          <Box flex={1} style={{ minWidth: 150 }}>
            <Select
              value={sourceFilter}
              onChange={(e: React.ChangeEvent<HTMLSelectElement>) => setSourceFilter(e.currentTarget.value)}
            >
              <option value="">Tất cả nguồn</option>
              <option value="SEO">SEO</option>
              <option value="ADS">ADS</option>
              <option value="ZALO">Zalo</option>
              <option value="HOTLINE">Hotline</option>
              <option value="OTHER">Khác</option>
            </Select>
          </Box>

          <Button
            icon={SearchIcon}
            text="Tìm kiếm"
            onClick={fetchLeads}
            tone="primary"
          />

          <Button
            icon={DownloadIcon}
            text="Xuất CSV"
            onClick={exportToCSV}
            tone="positive"
            disabled={leads.length === 0}
          />
        </Flex>

        {loading ? (
          <Flex justify="center" padding={5}>
            <Spinner />
          </Flex>
        ) : leads.length === 0 ? (
          <Card padding={4} tone="caution">
            <Text align="center">Không có lead nào</Text>
          </Card>
        ) : (
          <Box style={{ overflowX: "auto" }}>
            <table style={{ width: "100%", borderCollapse: "collapse" }}>
              <thead>
                <tr style={{ background: "#f3f3f3" }}>
                  <th style={thStyle}>Tên</th>
                  <th style={thStyle}>SĐT</th>
                  <th style={thStyle}>Dự án</th>
                  <th style={thStyle}>Nguồn</th>
                  <th style={thStyle}>Phân khu</th>
                  <th style={thStyle}>Tài chính</th>
                  <th style={thStyle}>Ngày</th>
                </tr>
              </thead>
              <tbody>
                {leads.map((lead) => (
                  <tr key={lead.id} style={{ borderBottom: "1px solid #eee" }}>
                    <td style={tdStyle}>
                      <Text weight="medium">{lead.name}</Text>
                      {lead.email && (
                        <Text size={1} muted>{lead.email}</Text>
                      )}
                    </td>
                    <td style={tdStyle}>
                      <a href={`tel:${lead.phone}`} style={{ color: "#0070f3" }}>
                        {lead.phone}
                      </a>
                    </td>
                    <td style={tdStyle}>{lead.project}</td>
                    <td style={tdStyle}>
                      <span style={getBadgeStyle(lead.source)}>
                        {lead.source}
                      </span>
                    </td>
                    <td style={tdStyle}>{lead.zone || "-"}</td>
                    <td style={tdStyle}>{lead.budget || "-"}</td>
                    <td style={tdStyle}>
                      <Text size={1}>
                        {new Date(lead.createdAt).toLocaleDateString("vi-VN")}
                      </Text>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </Box>
        )}
      </Stack>
    </Card>
  );
}

const thStyle: React.CSSProperties = {
  padding: "12px 8px",
  textAlign: "left",
  fontSize: "13px",
  fontWeight: 600,
};

const tdStyle: React.CSSProperties = {
  padding: "12px 8px",
  fontSize: "14px",
};

function getBadgeStyle(source: string): React.CSSProperties {
  const colors: Record<string, string> = {
    SEO: "#10b981",
    ADS: "#f59e0b",
    ZALO: "#3b82f6",
    HOTLINE: "#8b5cf6",
    OTHER: "#6b7280",
  };

  return {
    padding: "2px 8px",
    borderRadius: "4px",
    fontSize: "12px",
    fontWeight: 500,
    color: "white",
    background: colors[source] || colors.OTHER,
  };
}
