'use client'

import Link from 'next/link'
import { ShoppingBag, Trash2, ShoppingCart } from 'lucide-react'
import {
  Popover,
  PopoverContent,
  PopoverAnchor,
} from '@/components/ui/popover'
import { Button } from '@/components/ui/button'
import {
  Empty,
  EmptyHeader,
  EmptyMedia,
  EmptyTitle,
  EmptyDescription,
} from '@/components/ui/empty'

const REMOVE_ANIMATION_MS = 320

export default function CartDropdown({
  open,
  onOpenChange,
  onMouseEnter,
  onMouseLeave,
  cart,
  total,
  count,
  removeFromCart,
  updateQuantity,
  exitingCartIds,
  onRemoveItem,
}) {
  const handleRemove = (id) => {
    if (exitingCartIds.has(id)) return
    onRemoveItem(id)
  }

  return (
    <Popover open={open} onOpenChange={(o) => typeof o === 'boolean' && onOpenChange?.(o)}>
      <div
        className="header-cart-wrap"
        onMouseEnter={() => onMouseEnter?.()}
        onMouseLeave={() => onMouseLeave?.()}
      >
        <PopoverAnchor asChild>
          <Link
            href="/cart"
            className="action-btn"
            aria-label="Cart"
            aria-expanded={open}
          >
            <ShoppingBag className="h-[22px] w-[22px]" />
            <span className="count">{count}</span>
          </Link>
        </PopoverAnchor>
        <PopoverContent
          side="bottom"
          align="end"
          sideOffset={8}
          onMouseEnter={() => onMouseEnter?.()}
          onMouseLeave={() => onMouseLeave?.()}
          className="w-[380px] p-0 rounded-xl border border-border shadow-lg bg-white dark:bg-zinc-900 text-foreground overflow-hidden"
          onOpenAutoFocus={(e) => e.preventDefault()}
        >
          {cart.length === 0 ? (
            <div className="py-6 px-4">
              <Empty className="min-h-0 border-0 p-0">
                <EmptyHeader>
                  <EmptyMedia>
                    <ShoppingCart className="h-8 w-8 text-muted-foreground" />
                  </EmptyMedia>
                  <EmptyTitle>Your cart is empty</EmptyTitle>
                  <EmptyDescription>
                    Add items from the shop to see them here.
                  </EmptyDescription>
                </EmptyHeader>
                <Button asChild variant="default" size="sm" className="mt-4">
                  <Link href="/products">Browse products</Link>
                </Button>
              </Empty>
            </div>
          ) : (
            <>
              <div className="cart-dropdown__list-wrap">
                <ul className="p-3 flex flex-col gap-2">
                  {cart.map((item) => (
                    <li
                      key={item.id}
                      className={
                        exitingCartIds.has(item.id)
                          ? 'cart-dropdown__item-removing'
                          : 'cart-dropdown__item flex gap-3 p-2 rounded-lg bg-muted/50 hover:bg-muted/80 transition-colors'
                      }
                    >
                      <Link
                        href={`/product/${item.id}`}
                        className="shrink-0 w-14 h-14 rounded-md overflow-hidden bg-muted"
                      >
                        <img
                          src={item.image}
                          alt=""
                          className="w-full h-full object-cover"
                          width={56}
                          height={56}
                        />
                      </Link>
                      <div className="min-w-0 flex-1 flex flex-col gap-1">
                        <Link
                          href={`/product/${item.id}`}
                          className="text-sm font-medium leading-tight line-clamp-2 text-foreground hover:text-primary"
                        >
                          {item.name}
                        </Link>
                        <div className="flex items-center justify-between gap-2">
                          <div className="inline-flex items-center border rounded-md bg-background">
                            <button
                              type="button"
                              onClick={() => updateQuantity(item.id, item.quantity - 1)}
                              disabled={item.quantity <= 1}
                              className="h-7 w-7 flex items-center justify-center text-muted-foreground hover:text-foreground disabled:opacity-50"
                              aria-label="Decrease quantity"
                            >
                              −
                            </button>
                            <span className="min-w-[1.75rem] text-center text-sm tabular-nums">
                              {item.quantity}
                            </span>
                            <button
                              type="button"
                              onClick={() => updateQuantity(item.id, item.quantity + 1)}
                              className="h-7 w-7 flex items-center justify-center text-muted-foreground hover:text-foreground"
                              aria-label="Increase quantity"
                            >
                              +
                            </button>
                          </div>
                          <button
                            type="button"
                            onClick={() => handleRemove(item.id)}
                            className="p-1.5 rounded-md text-muted-foreground hover:text-destructive hover:bg-destructive/10 transition-colors"
                            aria-label="Remove from cart"
                          >
                            <Trash2 className="h-4 w-4" />
                          </button>
                        </div>
                        <p className="text-sm font-semibold text-foreground">
                          ${(item.price * item.quantity).toFixed(2)}
                        </p>
                      </div>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="border-t p-3 space-y-3">
                <div className="flex justify-between items-center text-sm">
                  <span className="text-muted-foreground">Total</span>
                  <span className="font-semibold text-primary">${total.toFixed(2)}</span>
                </div>
                <div className="flex gap-2">
                  <Button asChild variant="outline" size="sm" className="flex-1">
                    <Link href="/cart">View cart</Link>
                  </Button>
                  <Button asChild size="sm" className="flex-1">
                    <Link href="/cart">Checkout now</Link>
                  </Button>
                </div>
              </div>
            </>
          )}
        </PopoverContent>
      </div>
    </Popover>
  )
}
