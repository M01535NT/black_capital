"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { Bell } from "lucide-react";
import { Button } from "@/components/ui/button";
import { AdminTooltip } from "@/components/admin/admin-tooltip";

interface NotificationItem {
  id: string;
  title: string;
  body: string | null;
  href: string | null;
  type: string | null;
  read_at: string | null;
}

export function AdminTopbarActions() {
  const [open, setOpen] = useState(false);
  const [items, setItems] = useState<NotificationItem[]>([]);
  const [unread, setUnread] = useState(0);
  const isMounted = useRef(true);
  const inFlight = useRef(false);

  async function loadNotifications() {
    if (inFlight.current) return;
    inFlight.current = true;
    const res = await fetch("/api/admin/notifications");
    try {
      if (!res.ok) return;
      const json = await res.json();
      if (isMounted.current) {
        setItems(json.notifications || []);
        setUnread(json.unreadCount || 0);
      }
    } finally {
      inFlight.current = false;
    }
  }

  useEffect(() => {
    isMounted.current = true;
    loadNotifications();
    const interval = setInterval(() => {
      if (isMounted.current) loadNotifications();
    }, 30000);
    return () => {
      isMounted.current = false;
      clearInterval(interval);
    };
  }, []);

  async function markAllRead() {
    await fetch("/api/admin/notifications", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({}),
    });
    setUnread(0);
    await loadNotifications();
  }

  return (
    <div className="flex min-w-0 shrink-0 items-center gap-1.5 sm:gap-2">
      <div className="relative">
        <AdminTooltip label="Notificaciones">
          <Button
            type="button"
            variant="outline"
            size="icon"
            onClick={() => setOpen((current) => !current)}
            className="relative h-9 w-9 rounded-full border-border-strong bg-surface text-foreground hover:border-border-hover hover:bg-surface-elevated"
          >
            <Bell className="h-4 w-4" />
            {unread > 0 && (
              <span className="absolute -right-1 -top-1 flex h-4 min-w-4 items-center justify-center rounded-full bg-primary px-1 text-[10px] font-semibold tabular-nums text-primary-foreground">
                {unread}
              </span>
            )}
          </Button>
        </AdminTooltip>
        {open && (
          <>
            <button type="button" className="fixed inset-0 z-20 cursor-default" onClick={() => setOpen(false)} aria-label="Cerrar notificaciones" />
            <div className="fixed left-3 right-3 top-16 z-30 overflow-hidden rounded-2xl border border-border-strong bg-card shadow-2xl shadow-black/60 sm:absolute sm:left-auto sm:right-0 sm:top-auto sm:mt-2 sm:w-80">
              <div className="flex items-center justify-between border-b border-border px-4 py-3">
                <p className="text-sm font-medium text-foreground">Notificaciones</p>
                {unread > 0 && (
                  <button
                    type="button"
                    onClick={markAllRead}
                    className="text-xs font-medium text-primary transition-colors hover:text-primary-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/40"
                  >
                    Marcar leídas
                  </button>
                )}
              </div>
              <div className="max-h-96 overflow-auto">
                {items.length === 0 ? (
                  <p className="px-4 py-8 text-center text-sm text-muted-foreground">Sin notificaciones.</p>
                ) : (
                  items.map((item) => {
                    const body = item.body;
                    const content = (
                      <div className={`border-b border-border px-4 py-3 last:border-b-0 ${item.read_at ? "bg-transparent" : "bg-primary/5"}`}>
                        <p className="text-sm font-medium text-foreground">{item.title}</p>
                        {body && (
                          body.includes("<")
                            ? (
                              <div
                                className="mt-1 line-clamp-2 text-xs text-muted-foreground"
                                dangerouslySetInnerHTML={{ __html: body }}
                              />
                            )
                            : (
                              <p className="mt-1 line-clamp-2 text-xs text-muted-foreground">
                                {body}
                              </p>
                            )
                        )}
                      </div>
                    );
                    return item.href ? (
                      <Link key={item.id} href={item.href} onClick={() => setOpen(false)} className="block transition-colors hover:bg-surface">
                        {content}
                      </Link>
                    ) : (
                      <div key={item.id}>{content}</div>
                    );
                  })
                )}
              </div>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
