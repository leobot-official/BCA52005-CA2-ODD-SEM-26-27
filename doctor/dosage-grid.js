function addDosageRow() {
     const continer = document.getElememtById("dosageRowscontainer");
      const row = document.createElement("div");
    row.innerHTML=`<slected class = "medicine-select"requried>
      <option value ="">Select Medicine</option>
      </select>
   <input type="number"
          name="quantity"
           min="1"
         placeholder="Quantity"
         required>
    <input type="text"
        name="instructions"
        maxlenght="100"
       placeholder="Dosage instuctions"requried>
     <button type="button" class="remove-row">remove<button>
`;
container.appendChild(row);
row.querySelector(".remov-roe").addEventListener("click",function() {
  row.remove();
});
}