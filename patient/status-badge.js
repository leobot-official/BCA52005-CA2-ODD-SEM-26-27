function getFeedbackStatusHtml(prescriptionNumber, prescriptions) {
  const list = Array.isArray(prescriptions) ? prescriptions : [];

  const rx = list.find(function (p) {
    return p && p.prescriptionNumber === prescriptionNumber;
  });
  const hasFeedback =
    rx && typeof rx.feedback === "string" && rx.feedback.trim() !== "";
  return hasFeedback ? "Feedback Submitted" : "Pending";
}
