<template>
  <div class="index">
    <div class="container">
      <div ref="copyContainer" class="copy-container center-xy">
        <p>
          {{ displayedText }}
          <span ref="handle" class="handle"></span>
        </p>
        <button @click="$router.push('/')" class="Home">Home</button>
      </div>
    </div>

    <svg
      version="1.1"
      id="cb-replay"
      xmlns="http://www.w3.org/2000/svg"
      xmlns:xlink="http://www.w3.org/1999/xlink"
      x="0px"
      y="0px"
      viewBox="0 0 279.9 297.3"
      style="enable-background: new 0 0 279.9 297.3"
      xml:space="preserve"
    >
      <g>
        <path
          d="M269.4,162.6c-2.7,66.5-55.6,120.1-121.8,123.9c-77,4.4-141.3-60-136.8-136.9C14.7,81.7,71,27.8,140,27.8
		c1.8,0,3.5,0,5.3,0.1c0.3,0,0.5,0.2,0.5,0.5v15c0,1.5,1.6,2.4,2.9,1.7l35.9-20.7c1.3-0.7,1.3-2.6,0-3.3L148.6,0.3
		c-1.3-0.7-2.9,0.2-2.9,1.7v15c0,0.3-0.2,0.5-0.5,0.5c-1.7-0.1-3.5-0.1-5.2-0.1C63.3,17.3,1,78.9,0,155.4
		C-1,233.8,63.4,298.3,141.9,297.3c74.6-1,135.1-60.2,138-134.3c0.1-3-2.3-5.4-5.3-5.4l0,0C271.8,157.6,269.5,159.8,269.4,162.6z"
        />
      </g>
    </svg>
  </div>
</template>

<script setup>
import { ref, onMounted, onBeforeUnmount } from "vue";

const text = "404, page not found.";
const displayedText = ref("");
const handle = ref(null);

let typingTimeout;
let blinkInterval;
let replayEl;

function startTyping() {
  let i = 0;

  clearTimeout(typingTimeout);

  displayedText.value = "";

  function type() {
    if (i < text.length) {
      displayedText.value += text[i];
      i++;

      typingTimeout = setTimeout(type, 50 + Math.random() * 50);
    }
  }

  type();
}

onMounted(() => {
  setTimeout(() => {
    startTyping();
  }, 2000);

  blinkInterval = setInterval(() => {
    if (handle.value) {
      handle.value.style.opacity =
        handle.value.style.opacity === "0" ? "1" : "0";
    }
  }, 400);

  replayEl = document.getElementById("cb-replay");
  if (replayEl) {
    replayEl.addEventListener("click", () => {
      setTimeout(startTyping, 2000);
    });
  }
});

onBeforeUnmount(() => {
  clearTimeout(typingTimeout);
  clearInterval(blinkInterval);

  if (replayEl) {
    replayEl.removeEventListener("click", startTyping);
  }
});
</script>

<style lang="scss" scoped>
@import url("https://fonts.googleapis.com/css?family=Roboto+Mono");

.Home {
  background-color: #111111;
  border: none;
  margin-top: 20vh;
  padding: 10px 15px;
  font-weight: 900;
  font-size: 25px;
  border-radius: 20px;
  color: #ffae35;
  transition: 0.5s;
  &:hover {
    background: #292929;
    color: #ff9900;
  }
}

.copy-container {
  text-align: center;
  position: relative;
}

.center-xy {
  top: 55%;
  left: 50%;
  transform: translate(-50%, -50%);
  position: absolute;
}

html,
body {
  font-family: "Roboto Mono", monospace;
  font-size: 16px;
}

html {
  box-sizing: border-box;
  user-select: none;
}

*,
*:before,
*:after {
  box-sizing: inherit;
}

.container {
  width: 100%;
  height: 70vh;
  background-color: #000000;
}

.copy-container {
  text-align: center;
}

p {
  color: #ff9900;
  font-size: 24px;
  letter-spacing: 0.2px;
  margin: 0;
}

.handle {
  display: inline-block;
  width: 8px;
  height: 24px;
  background: #ffe500;
  margin-left: 5px;
}

#cb-replay {
  fill: #666;
  width: 3vh;
  margin: 15px;
  right: 10vb;
  bottom: 24vh;
  position: absolute;
  overflow: inherit;
  cursor: pointer;

  &:hover {
    fill: #888;
  }
}

@media (max-width: 900px) {
  .container {
    padding-top: 140px;
    min-height: calc(100vh - 140px);
  }

  .center-xy {
    top: 58%;
    left: 50%;
    transform: translate(-50%, -50%);
    width: 100%;
    padding: 0 20px;
  }

  p {
    font-size: 22px;
    line-height: 1.4;
  }

  .Home {
    margin-top: 40px;
  }
}

@media (max-width: 500px) {
  .container {
    padding-top: 170px;
  }

  .center-xy {
    top: 60%;
  }

  p {
    font-size: 18px;
  }

  .handle {
    height: 18px;
  }

  .Home {
    font-size: 22px;
    padding: 12px 18px;
  }
}
</style>
