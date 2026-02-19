"use client";

import React, { useState } from "react";
import dynamic from "next/dynamic";
import { Button } from "~/components/ui/button"; // shadcn/ui Button
import { Textarea } from "~/components/ui/textarea"; // Assuming a shadcn/ui Textarea component
import { Tabs, TabsContent, TabsList, TabsTrigger } from "~/components/ui/tabs"; // Assuming shadcn/ui Tabs

import remarkGfm from "remark-gfm";

// Dynamically import ReactMarkdown as it might contain client-side code
const ReactMarkdown = dynamic(() => import("react-markdown"), { ssr: false });

interface MarkdownEditorProps {
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
  className?: string;
}

export function MarkdownEditor({
  value,
  onChange,
  placeholder,
  className,
}: MarkdownEditorProps) {
  const [activeTab, setActiveTab] = useState<"write" | "preview">("write");

  return (
    <div className={className}>
      <Tabs value={activeTab} onValueChange={(tab) => setActiveTab(tab as "write" | "preview")}>
        <TabsList className="grid w-full grid-cols-2">
          <TabsTrigger value="write">Write</TabsTrigger>
          <TabsTrigger value="preview">Preview</TabsTrigger>
        </TabsList>
        <TabsContent value="write">
          <Textarea
            value={value}
            onChange={(e) => onChange(e.target.value)}
            placeholder={placeholder}
            rows={10}
            className="w-full"
          />
        </TabsContent>
        <TabsContent value="preview" className="prose dark:prose-invert max-w-none p-2 border rounded-md min-h-[10rem]">
          <ReactMarkdown remarkPlugins={[remarkGfm]}>{value}</ReactMarkdown>
        </TabsContent>
      </Tabs>
    </div>
  );
}
