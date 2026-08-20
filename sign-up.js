/**
 * sign-up.js - Xử lý chức năng đăng ký tài khoản
 *
 * TODO: Sinh viên cần hoàn thành các chức năng sau:
 *
 * 1. Lấy dữ liệu users từ localStorage ('userList')
 *
 * 2. Lấy các phần tử DOM cần thiết:
 *    - Form đăng ký: #sign-up-form
 *    - Input email: #email
 *    - Input username: #username
 *    - Input password: #password
 *    - Icon hiện/ẩn password: .fa-eye, .fa-eye-slash
 *    - Các thông báo lỗi: #sign-up-validation, #sign-up-toast, #sign-up-error,
 *      .email-exist, .email-error, .password-min-length-error,
 *      .password-number-required-error, .password-uppercase-lowercase-error
 *
 * 3. Hàm kiểm tra rỗng (isEmpty):
 *    - email, username, password đều không được rỗng
 *    - Hiện #sign-up-validation nếu có trường rỗng
 *
 * 4. Hàm kiểm tra định dạng email (isValidationEmail):
 *    - Dùng regex để kiểm tra định dạng email hợp lệ
 *    - Hiện .email-error nếu sai định dạng
 *
 * 5. Hàm kiểm tra email đã tồn tại (isExistEmail):
 *    - Dùng Array.some() kiểm tra email trùng trong danh sách
 *    - Hiện .email-exist nếu đã tồn tại
 *
 * 6. Hàm kiểm tra mật khẩu (isPasswordValid):
 *    - Tối thiểu 8 ký tự → hiện .password-min-length-error
 *    - Phải có chữ hoa và chữ thường → hiện .password-uppercase-lowercase-error
 *    - Phải có chữ số → hiện .password-number-required-error
 *
 * 7. Hàm reset thông báo lỗi (resetErrorMsg)
 *
 * 8. Gắn sự kiện submit cho form:
 *    - Ngăn chặn hành vi mặc định
 *    - Chạy tất cả kiểm tra
 *    - Nếu hợp lệ: tạo user mới, lưu vào localStorage, hiện toast,
 *      chuyển về sign-in.html sau 800ms
 *
 * 9. Chức năng hiện/ẩn mật khẩu (show/hide password toggle)
 *
 * 10. Reset thông báo khi người dùng nhập lại
 *
 * Gợi ý tạo usercode duy nhất:
 *    - Tạo chuỗi ngẫu nhiên kết hợp chữ + số
 *    - Kiểm tra không trùng với usercode đã có trong danh sách
 */

// TODO: Viết code của bạn ở đây

//1 - Lấy danh sách user hiện có
let userList = JSON.parse(localStorage.getItem("userList")) || [];

//2- Lấy input trong HTML (Lấy các phần tử DOM cần thiết:)
let signUpForm = document.getElementById("sign-up-form");

let email = document.getElementById("email");
let username = document.getElementById("username");
let password = document.getElementById("password");

let eye = document.querySelector(".fa-eye");
let eyeSlash = document.querySelector(".fa-eye-slash");

let signUpValidation = document.getElementById("sign-up-validation");
let signUpToast = document.getElementById("sign-up-toast");
let signUpError = document.getElementById("sign-up-error");

let emailExist = document.querySelector(".email-exist");
let emailError = document.querySelector(".email-error");



let passwordMinLengthError = document.querySelector(
    ".password-min-length-error"
);

let passwordNumberRequiredError = document.querySelector(
    ".password-number-required-error"
);

let passwordUppercaseLowercaseError = document.querySelector(
    ".password-uppercase-lowercase-error"
);

let emailCannotBlank = document.querySelector(".email-cannot-blank");
let usernameCannotBlank = document.querySelector(".username-cannot-blank");
let passwordCannotBlank = document.querySelector(".password-cannot-blank");


// 3 - Hàm kiểm tra rỗng (isEmpty):
function isEmpty () {
    if (
        email.value.trim() === "" ||
        username.value.trim() === "" ||
        password.value.trim() === ""
    ) {
        signUpValidation.classList.remove("hidden");
    }
    if (email.value.trim() === "") {
        emailCannotBlank.classList.remove("hidden");
    }
    if (username.value.trim() === "") {
        usernameCannotBlank.classList.remove("hidden");
    }
    if (password.value.trim() === "") {
        passwordCannotBlank.classList.remove("hidden");
    }
}

// 4 - Hàm kiểm tra định dạng email (isValidationEmail):
function isValidationEmail() {
    let emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (email.value.trim() !== "" && !emailRegex.test(email.value)) {
        emailError.classList.remove("hidden");
    }
}

//5 - Hàm kiểm tra email đã tồn tại (isExistEmail):
function isExistEmail() {
    let isExist = userList.some(function (user) {
        return user.email === email.value; //kiểm tra trong userList xem có user nào có email giống email đang nhập không, rồi lưu kết quả true/false vào isExist.
    });
    if (isExist) {
        emailExist.classList.remove("hidden");
    }
}

//6 - Hàm kiểm tra mật khẩu (isPasswordValid)

// Tối thiểu 8 kí tự
if (password.value.length < 8) {
    passwordMinLengthError.classList.remove("hidden");
}

// Phải có chữ hoa và chữ thường
if (!/[A-Z]/.test(password.value) ||
    !/[a-z]/.test(password.value)) {
        passwordUppercaseLowercaseError.classList.remove("hidden");
    }

// Phải có chữ số
if (!/[0-9]/.test(password.value)) {
    passwordNumberRequiredError.classList.remove("hidden");
}