<!-- <template>
    <aside class="h-full bg-gray-900 text-white flex flex-col">
        <div class="p-4 text-xl font-bold border-b border-gray-700">RAG 客服</div>

        <nav class="flex-1 p-3 space-y-1">
            <router-link v-for="item in navItems" :key="item.path" :to="item.path"
                class="flex items-center gap-3 px-3 py-2 rounded-lg transition-colors"
                :class="$route.path === item.path ? 'bg-gray-700' : 'hover:bg-gray-800'">
                <span>{{ item.icon }}</span>
                <span>{{ item.label }}</span>
            </router-link>
        </nav>
    </aside>
</template>

<script setup lang="ts">
const navItems = [
    { path: '/chat', label: '对话', icon: '💬' },
    { path: '/history', label: '历史记录', icon: '📋' },
    { path: '/settings', label: '设置', icon: '⚙️' },
]
</script> -->

<script setup lang="ts">
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarInset,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarProvider,
  SidebarRail,
  SidebarTrigger,
} from '@/components/ui/sidebar'
import { Search, Settings, Upload, PlusCircle, User2, HomeIcon } from 'lucide-vue-next'
import DropdownMenu from './ui/dropdown-menu/DropdownMenu.vue';
import DropdownMenuTrigger from './ui/dropdown-menu/DropdownMenuTrigger.vue';
import DropdownMenuContent from './ui/dropdown-menu/DropdownMenuContent.vue';
import DropdownMenuItem from './ui/dropdown-menu/DropdownMenuItem.vue';

// 菜单内容
const items = [
  {
    title: '新对话',
    url: '#',
    icon: PlusCircle,
  },
  {
    title: '上传文件',
    url: '#',
    icon: Upload,
  },
  {
    title: '历史记录',
    url: '#',
    icon: Search,
  },
  {
    title: '设置',
    url: '#',
    icon: Settings,
  },
]

</script>

<template>
  <SidebarProvider>
    <Sidebar variant="inset" collapsible="icon">
      <SidebarHeader>
        <SidebarMenu>
          <SidebarMenuItem>
            <SidebarMenuButton size="lg">
              <HomeIcon/>
            </SidebarMenuButton>
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarHeader>
      <SidebarContent>
        <SidebarGroup>
          <SidebarGroupLabel>Application</SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu>
              <SidebarMenuItem v-for="item in items" :key="item.title">
                <SidebarMenuButton as-child>
                  <a :href="item.url">
                    <component :is="item.icon" />
                    <span>{{ item.title }}</span>
                  </a>
                </SidebarMenuButton>
              </SidebarMenuItem>
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>
      <SidebarFooter>
        <SidebarMenu>
          <SidebarMenuItem>
            <DropdownMenu>
              <DropdownMenuTrigger as-child>
                <SidebarMenuButton class="flex items-center justify-start gap-2">
                  <User2 />
                  <div class="flex-row">
                    <div class="gap-2 flex-col">
                      <div>陌仟 苏</div>
                      <div>免费版</div>
                    </div>
                  </div>
                </SidebarMenuButton>
              </DropdownMenuTrigger>
              <DropdownMenuContent side="top" class="w-(--reka-popper-anchor-width)">
                <DropdownMenuItem>
                  <span>Account</span>
                </DropdownMenuItem>
                <DropdownMenuItem>
                  <span>Billing</span>
                </DropdownMenuItem>
                <DropdownMenuItem>
                  <span>Sign out</span>
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarFooter>
      <SidebarRail />
    </Sidebar>
    <SidebarInset>
      <header
        class="flex h-16 shrink-0 items-center gap-2 transition-[width,height] ease-linear group-has-[[data-collapsible=icon]]/sidebar-wrapper:h-12">
        <div class="flex items-center gap-2 px-4">
          <SidebarTrigger class="-ml-1" />
        </div>
      </header>
      <router-view />
    </SidebarInset>
  </SidebarProvider>
</template>
