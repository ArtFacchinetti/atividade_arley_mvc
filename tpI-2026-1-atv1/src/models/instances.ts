import { LinearStructure } from "./LinearStructure";
import { ListStructure } from "./ListStructure";
import { Queue } from "./Queue";
import { Stack } from "./Stack";

export const stack = new Stack<unknown>("Pilha Principal");
export const queue = new Queue<unknown>("Fila Principal");
export const list = new ListStructure<unknown>("Lista Principal");

export function getStructureStats() {
  return {
    totalEstruturasCriadas: LinearStructure.getCreatedStructures(),
    estruturas: [
      {
        id: stack.getId(),
        name: stack.name,
        tamanho: stack.getSize(),
        tipo: "pilha",
      },
      {
        id: queue.getId(),
        name: queue.name,
        tamanho: queue.getSize(),
        tipo: "fila",
      },
      {
        id: list.getId(),
        name: list.name,
        tamanho: list.getSize(),
        tipo: "lista",
      },
    ],
  };
}
