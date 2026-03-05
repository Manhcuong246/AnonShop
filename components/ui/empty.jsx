'use client'

import * as React from 'react'
import { cn } from '@/lib/utils'

const Empty = React.forwardRef(({ className, ...props }, ref) => (
  <div
    ref={ref}
    role="status"
    aria-label="Empty state"
    className={cn(
      'flex min-h-[200px] flex-col items-center justify-center rounded-lg border border-dashed p-8 text-center',
      className
    )}
    {...props}
  />
))
Empty.displayName = 'Empty'

const EmptyHeader = React.forwardRef(({ className, ...props }, ref) => (
  <div ref={ref} className={cn('flex flex-col items-center gap-2', className)} {...props} />
))
EmptyHeader.displayName = 'EmptyHeader'

const EmptyMedia = React.forwardRef(({ className, ...props }, ref) => (
  <div
    ref={ref}
    className={cn(
      'flex h-16 w-16 items-center justify-center rounded-full bg-muted text-muted-foreground',
      className
    )}
    {...props}
  />
))
EmptyMedia.displayName = 'EmptyMedia'

const EmptyTitle = React.forwardRef(({ className, ...props }, ref) => (
  <h3
    ref={ref}
    className={cn('text-lg font-semibold tracking-tight text-foreground', className)}
    {...props}
  />
))
EmptyTitle.displayName = 'EmptyTitle'

const EmptyDescription = React.forwardRef(({ className, ...props }, ref) => (
  <p ref={ref} className={cn('text-sm text-muted-foreground', className)} {...props} />
))
EmptyDescription.displayName = 'EmptyDescription'

export { Empty, EmptyHeader, EmptyMedia, EmptyTitle, EmptyDescription }
