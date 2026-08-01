import Swal from "sweetalert2";

const swal = Swal.mixin({
  buttonsStyling: false,
  customClass: {
    confirmButton: "btn btn-primary me-2",
    cancelButton: "btn btn-outline-danger",
  },
});

export default swal;
