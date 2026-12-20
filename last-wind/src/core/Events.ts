/** Minimal typed event bus. OWNER: Director. */
export type Handler<T> = (payload: T) => void;

export class EventBus<M> {
  private handlers = new Map<keyof M, Set<Handler<never>>>();

  on<K extends keyof M>(name: K, handler: Handler<M[K]>): () => void {
    let set = this.handlers.get(name);
    if (!set) {
      set = new Set();
      this.handlers.set(name, set);
    }
    set.add(handler as Handler<never>);
    return () => this.off(name, handler);
  }

  once<K extends keyof M>(name: K, handler: Handler<M[K]>): () => void {
    const off = this.on(name, (payload) => {
      off();
      handler(payload);
    });
    return off;
  }

  off<K extends keyof M>(name: K, handler: Handler<M[K]>): void {
    this.handlers.get(name)?.delete(handler as Handler<never>);
  }

  emit<K extends keyof M>(name: K, payload: M[K]): void {
    const set = this.handlers.get(name);
    if (!set) return;
    for (const handler of [...set]) {
      try {
        (handler as Handler<M[K]>)(payload);
      } catch (error) {
        console.error(`[events] handler for "${String(name)}" threw`, error);
      }
    }
  }

  clear(): void {
    this.handlers.clear();
  }
}
