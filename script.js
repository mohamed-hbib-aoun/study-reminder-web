function markDoneDemo(button) {
  const row = button.closest("tr");
  const statusCell = row.querySelector(".status");
  statusCell.textContent = "Done";
  statusCell.classList.remove("pending");
  statusCell.classList.add("done");
  button.disabled = true;
  button.textContent = "Marked";
}