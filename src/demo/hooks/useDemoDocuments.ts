import { sampleDocument } from "../data/sampleDocuments";
import { useLocalStorage } from "./useLocalStorage";

export function useDemoDocuments() {
  const [content, setContent] = useLocalStorage("novatext-demo-content", sampleDocument);
  return { content, setContent };
}
