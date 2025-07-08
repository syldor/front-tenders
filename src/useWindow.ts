import { ref, onMounted, onUnmounted, computed } from "vue";

export function useWindow(minWidth = 854) {
  const win = ref({
    width: 0,
    height: 0,
  });

  const onWindowsResize = () => {
    win.value.width = window.innerWidth;
    win.value.height = window.innerHeight;
  };

  const mobileView = computed(() => win.value.width < minWidth);
  const width = computed(() => win.value.width);

  onMounted(() => {
    window.addEventListener("resize", onWindowsResize);
    onWindowsResize();
  });

  onUnmounted(() => {
    window.removeEventListener("resize", onWindowsResize);
  });

  return {
    mobileView,
    width,
  };
}
