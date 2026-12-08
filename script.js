//your JS code here. If required.
const colorSelect = document.getElementById('colorSelect');
    const removeBtn = document.querySelector('input[type="button"][value="Select and Remove"]');

    function removeSelectedColor() {
      if (colorSelect.selectedIndex !== -1) {
        colorSelect.remove(colorSelect.selectedIndex);
      }
    }

    removeBtn.addEventListener('click', removeSelectedColor);