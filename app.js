    const input = document.getElementById("taskInput");
    const addBtn = document.getElementById("addBtn");
    const list = document.getElementById("taskList");

    function addTask() {
      const text = input.value.trim();
      if (text === "") return;

      const li = document.createElement("li");
      const span = document.createElement("span");
      span.textContent = text;
      
      span.addEventListener("click", () => {
        span.classList.toggle("done");
      });

      const delBtn = document.createElement("button");
      delBtn.textContent = "✖";
      delBtn.addEventListener("click", () => li.remove());

      li.appendChild(span);
      li.appendChild(delBtn);
      list.appendChild(li);

      input.value = "";
    }

    addBtn.addEventListener("click", addTask);
    input.addEventListener("keypress", e => { if (e.key === "Enter") addTask(); });
