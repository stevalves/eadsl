"use client";

import { useState } from "react";
import Editor from "react-simple-code-editor";
import { highlight, languages } from "prismjs/components/prism-core";
import "prismjs/components/prism-clike";
import "prismjs/components/prism-javascript";
import "prismjs/themes/prism.css";
import {Plus, Minus} from "lucide-react";

interface iCodeEditorProps {
  className?: string;
  fontSize?: number;
  padding?: number;
}

function CodeEditor({
  className,
  fontSize = 14,
  padding = 24,
}: iCodeEditorProps) {
  const [code, setCode] = useState<string>(
    `function add(a, b) {\n  return a + b;\n}\n\nconsole.log(add(2, 3));`,
  );

  const [size, setSize] = useState<number>(fontSize);

  const increaseSize = () => setSize(size + 1);
  const decreaseSize = () => setSize(size - 1);

  return (
    <div className="flex flex-col gap-2">
      <div className="flex justify-end gap-2">
        <button onClick={decreaseSize} className="p-1 cursor-pointer border border-white rounded-md">
          <Minus size={16} />
        </button>
        <button onClick={increaseSize} className="p-1 cursor-pointer border border-white rounded-md">
          <Plus size={16} />
        </button>
      </div>
      <Editor
        className={`${className}`}
        value={code}
        onValueChange={(code) => setCode(code)}
        highlight={(code) => highlight(code, languages.js)}
        padding={padding}
        style={{
          fontFamily: '"Fira code", "Fira Mono", monospace',
          fontSize: size,
        }}
      />
    </div>
  );
}

export default CodeEditor;
