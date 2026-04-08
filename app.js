const vm = Vue.createApp({
  data() {
    return {
      perspective: 100,
      rotate: {
        x: 180,
        y: 180,
        z: 0,
      },
    };
  },
  methods: {
    reset() {
      this.perspective = 100;
      this.rotate = { x: 0, y: 0, z: 0 };
    },
    async copy() {
      const css = `transform: ${this.box.transform}`;
      await navigator.clipboard.writeText(css);

      alert("CSS copied to clipboard!");
    },
  },
  computed: {
    boxTransform() {
      return {
        transform: `perspective(${this.perspective}px) rotateX(${this.rotate.x}deg) rotateY(${this.rotate.y}deg) rotateZ(${this.rotate.z}deg)`,
      };
    },
    bgColor() {
      return {
        backgroundColor: `hsl(${this.rotate.x}, 100%, 50%)`,
      };
    },
    borderColor() {
      return {
        borderColor: `hsl(${this.rotate.y}, 100%, 50%)`,
      };
    },
    textColor() {
        return {
            color: `hsl(${this.rotate.x}, 100%, 50%)`,
        }
    }
  },
}).mount("#app");
