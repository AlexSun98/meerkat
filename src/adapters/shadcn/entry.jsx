// The runtime entry of the shadcn adapter. scripts/build-runtime.js shadcn bundles it.
// Contract: a default export { modules, Root, extraScope, init }. See scripts/build-runtime.js.
// shadcn/ui is not a package: its components are source files in components/. They need Tailwind CSS v4,
// so init() starts the Tailwind browser compiler with theme.css.
import * as ButtonModule from './components/button';
import * as BadgeModule from './components/badge';
import * as CardModule from './components/card';
import * as InputModule from './components/input';
import * as LabelModule from './components/label';
import * as SelectModule from './components/select';
import * as TableModule from './components/table';
import * as DialogModule from './components/dialog';
import * as DropdownMenuModule from './components/dropdown-menu';
import * as TabsModule from './components/tabs';
import * as TextareaModule from './components/textarea';
import * as CheckboxModule from './components/checkbox';
import * as SeparatorModule from './components/separator';
import * as BreadcrumbModule from './components/breadcrumb';
import * as SheetModule from './components/sheet';
import * as AlertModule from './components/alert';
import * as AvatarModule from './components/avatar';
import * as SonnerModule from './components/sonner';
import { cn } from './lib/utils';
import { toast } from 'sonner';
import themeCss from './theme.css';
import {
  Plus, Pencil, Trash2, MoreHorizontal, Search, X, Check, ArrowLeft, ChevronRight, ChevronDown,
  Filter, Download, Upload, RefreshCw, Settings, House, User, Users, Eye, Send,
  Save, Info, TriangleAlert, CircleCheck, CircleX, Calendar, FileText, Folder, Bell, LogOut,
  Menu, Copy, ExternalLink, CircleHelp, Mail, Phone, Star, Paperclip, ArrowUpDown,
} from 'lucide-react';

// The icons that the runtime has, by their lucide names. A developer imports one as: import { Plus } from 'lucide-react';
const icons = {
  Plus, Pencil, Trash2, MoreHorizontal, Search, X, Check, ArrowLeft, ChevronRight, ChevronDown,
  Filter, Download, Upload, RefreshCw, Settings, House, User, Users, Eye, Send,
  Save, Info, TriangleAlert, CircleCheck, CircleX, Calendar, FileText, Folder, Bell, LogOut,
  Menu, Copy, ExternalLink, CircleHelp, Mail, Phone, Star, Paperclip, ArrowUpDown,
};

// The root: the prototype, and the place of the toasts of sonner (toast('Saved') shows one).
function Root({ children }) {
  return (
    <>
      {children}
      <SonnerModule.Toaster position="bottom-center" />
    </>
  );
}

// The theme goes in a <style type="text/tailwindcss">. The Tailwind browser compiler reads each such tag.
// It starts after the page is parsed, for two reasons:
// - The page marks its own style tags with data-shell when it opens, and an export keeps only those.
//   The theme tag and the compiled CSS are made again when an export opens, so they must not get the mark.
// - The compiler reads the theme tags when it starts. Without a theme tag, it adds the full Tailwind with
//   its preflight, and the preflight changes the spec area.
function init() {
  // sonner adds its CSS in a style tag when its module runs. That is before the page marks its own style tags,
  // so the page marks it too, and each export would keep one more copy. start() removes the mark.
  const sonnerCss = Array.prototype.filter.call(document.querySelectorAll('style'), (s) => s.textContent.indexOf('[data-sonner-toaster]') >= 0);
  const start = () => {
    sonnerCss.forEach((s) => s.removeAttribute('data-shell'));
    let tag = document.getElementById('meerkatShadcnTheme');
    if (!tag) {
      tag = document.createElement('style');
      tag.id = 'meerkatShadcnTheme';
      tag.type = 'text/tailwindcss';
      document.head.appendChild(tag);
    }
    tag.textContent = themeCss;
    // The compiler runs when its module runs. esbuild keeps it in this file: no network.
    import('@tailwindcss/browser');
  };
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start, { once: true });
  else start();
}

export default {
  modules: {
    '@/components/ui/button': ButtonModule,
    '@/components/ui/badge': BadgeModule,
    '@/components/ui/card': CardModule,
    '@/components/ui/input': InputModule,
    '@/components/ui/label': LabelModule,
    '@/components/ui/select': SelectModule,
    '@/components/ui/table': TableModule,
    '@/components/ui/dialog': DialogModule,
    '@/components/ui/dropdown-menu': DropdownMenuModule,
    '@/components/ui/tabs': TabsModule,
    '@/components/ui/textarea': TextareaModule,
    '@/components/ui/checkbox': CheckboxModule,
    '@/components/ui/separator': SeparatorModule,
    '@/components/ui/breadcrumb': BreadcrumbModule,
    '@/components/ui/sheet': SheetModule,
    '@/components/ui/alert': AlertModule,
    '@/components/ui/avatar': AvatarModule,
    '@/components/ui/sonner': SonnerModule,
    'lucide-react': icons,
  },
  Root,
  extraScope: { cn, toast, icons },
  init,
};
