import { CustomButtonColor } from "./CustomButtonColor/CustomButtonColor.js";

export const CustomButton = ({
  id,
  icon = "bx-cog",
  color = "secondary",
  title = "Action",
  className = "",
  flag = "",
  x = "",
  y = "",
  z = "",
}) => {
  const buttonColor = CustomButtonColor[color] || CustomButtonColor.secondary;

  return `
    <button
      type="button"
      class="btn table-action-btn action-btn-custom btn-custom ${className}"
      data-id="${id}"
      data-flag="${flag}"
      data-x="${x}"
      data-y="${y}"
      data-z="${z}"
      style="
        --custom-color: ${buttonColor.color};
        --custom-hover-color: ${buttonColor.hoverColor};
      "
      title="${title}"
      aria-label="${title}">
      
      <span class="action-shimmer"></span>

      <i class="bx ${icon}"></i>
    </button>
  `;
};
