import { memo, type ComponentType } from "react";
import { ComponentPlayground } from "./components/ComponentPlayground";
import type { ReactComponentSlug } from "./inspection/react-component-sources";
import { ButtonPlayground } from "./examples/Buttons/ButtonPlayground";
import { ButtonGroupPlayground } from "./examples/Buttons/ButtonGroupPlayground";
import { CloseButtonExample } from "./examples/Buttons/CloseButtonExample";
import { ToggleButtonExample } from "./examples/Buttons/ToggleButtonExample";
import { ToggleButtonGroupExample } from "./examples/Buttons/ToggleButtonGroupExample";
import { CheckboxPlayground } from "./examples/Forms/CheckboxPlayground";
import { CheckboxGroupPlayground } from "./examples/Forms/CheckboxGroupPlayground";
import { DescriptionExample } from "./examples/Forms/DescriptionExample";
import { ErrorMessageExample } from "./examples/Forms/ErrorMessageExample";
import { FieldErrorExample } from "./examples/Forms/FieldErrorExample";
import { FieldsetPlayground } from "./examples/Forms/FieldsetPlayground";
import { FormExample } from "./examples/Forms/FormExample";
import { InputPlayground } from "./examples/Forms/InputPlayground";
import { InputGroupExample } from "./examples/Forms/InputGroupExample";
import { InputOTPPlayground } from "./examples/Forms/InputOTPPlayground";
import { LabelExample } from "./examples/Forms/LabelExample";
import { NumberFieldPlayground } from "./examples/Forms/NumberFieldPlayground";
import { RadioGroupPlayground } from "./examples/Forms/RadioGroupPlayground";
import { SearchFieldExample } from "./examples/Forms/SearchFieldExample";
import { TextAreaExample } from "./examples/Forms/TextAreaExample";
import { TextFieldExample } from "./examples/Forms/TextFieldExample";
import { CalendarPlayground } from "./examples/DateAndTime/CalendarPlayground";
import { DateFieldExample } from "./examples/DateAndTime/DateFieldExample";
import { DatePickerExample } from "./examples/DateAndTime/DatePickerExample";
import { DateRangePickerPlayground } from "./examples/DateAndTime/DateRangePickerPlayground";
import { RangeCalendarExample } from "./examples/DateAndTime/RangeCalendarExample";
import { TimeFieldPlayground } from "./examples/DateAndTime/TimeFieldPlayground";
import { AccordionPlayground } from "./examples/Navigation/AccordionPlayground";
import { BreadcrumbsPlayground } from "./examples/Navigation/BreadcrumbsPlayground";
import { DisclosureExample } from "./examples/Navigation/DisclosureExample";
import { DisclosureGroupPlayground } from "./examples/Navigation/DisclosureGroupPlayground";
import { LinkExample } from "./examples/Navigation/LinkExample";
import { PaginationExample } from "./examples/Navigation/PaginationExample";
import { TabsPlayground } from "./examples/Navigation/TabsPlayground";
import { AlertDialogPlayground } from "./examples/Overlays/AlertDialogPlayground";
import { DrawerPlayground } from "./examples/Overlays/DrawerPlayground";
import { ModalExample } from "./examples/Overlays/ModalExample";
import { PopoverExample } from "./examples/Overlays/PopoverExample";
import { SheetPlayground } from "./examples/Overlays/SheetPlayground";
import { ToastPlayground } from "./examples/Overlays/ToastPlayground";
import { TooltipExample } from "./examples/Overlays/TooltipExample";
import { DropdownPlayground } from "./examples/Collections/DropdownPlayground";
import { ListBoxExample } from "./examples/Collections/ListBoxExample";
import { TagGroupPlayground } from "./examples/Collections/TagGroupPlayground";
import { SliderExample } from "./examples/Controls/SliderExample";
import { SwitchExample } from "./examples/Controls/SwitchExample";
import { AlertPlayground } from "./examples/Feedback/AlertPlayground";
import { MeterPlayground } from "./examples/Feedback/MeterPlayground";
import { ProgressBarPlayground } from "./examples/Feedback/ProgressBarPlayground";
import { ProgressCircleExample } from "./examples/Feedback/ProgressCircleExample";
import { SkeletonExample } from "./examples/Feedback/SkeletonExample";
import { SpinnerExample } from "./examples/Feedback/SpinnerExample";
import { CardPlayground } from "./examples/Layout/CardPlayground";
import { SeparatorExample } from "./examples/Layout/SeparatorExample";
import { SurfacePlayground } from "./examples/Layout/SurfacePlayground";
import { ToolbarExample } from "./examples/Layout/ToolbarExample";
import { AvatarPlayground } from "./examples/Media/AvatarPlayground";
import { AvatarGroupPlayground } from "./examples/Media/AvatarGroupPlayground";
import { AutocompletePlayground } from "./examples/Pickers/AutocompletePlayground";
import { ComboBoxPlayground } from "./examples/Pickers/ComboBoxPlayground";
import { SelectPlayground } from "./examples/Pickers/SelectPlayground";
import { KbdExample } from "./examples/Typography/KbdExample";
import { TypographyExample } from "./examples/Typography/TypographyExample";
import { BadgeExample } from "./examples/DataDisplay/BadgeExample";
import { ChipPlayground } from "./examples/DataDisplay/ChipPlayground";
import { TablePlayground } from "./examples/DataDisplay/TablePlayground";
import { ColorAreaExample } from "./examples/Colors/ColorAreaExample";
import { ColorFieldExample } from "./examples/Colors/ColorFieldExample";
import { ColorPickerPlayground } from "./examples/Colors/ColorPickerPlayground";
import { ColorSliderExample } from "./examples/Colors/ColorSliderExample";
import { ColorSwatchExample } from "./examples/Colors/ColorSwatchExample";
import { ColorSwatchPickerPlayground } from "./examples/Colors/ColorSwatchPickerPlayground";
import { ScrollShadowPlayground } from "./examples/Utilities/ScrollShadowPlayground";

export const COMPONENT_CATEGORIES: readonly {
  title: string;
  examples: readonly (readonly [ReactComponentSlug, ComponentType])[];
}[] = [
  {
    title: "Buttons",
    examples: [
      ["button", ButtonPlayground],
      ["button-group", ButtonGroupPlayground],
      ["close-button", CloseButtonExample],
      ["toggle-button", ToggleButtonExample],
      ["toggle-button-group", ToggleButtonGroupExample],
    ],
  },
  {
    title: "Forms",
    examples: [
      ["checkbox", CheckboxPlayground],
      ["checkbox-group", CheckboxGroupPlayground],
      ["description", DescriptionExample],
      ["error-message", ErrorMessageExample],
      ["field-error", FieldErrorExample],
      ["fieldset", FieldsetPlayground],
      ["form", FormExample],
      ["input", InputPlayground],
      ["input-group", InputGroupExample],
      ["input-otp", InputOTPPlayground],
      ["label", LabelExample],
      ["number-field", NumberFieldPlayground],
      ["radio-group", RadioGroupPlayground],
      ["search-field", SearchFieldExample],
      ["text-area", TextAreaExample],
      ["text-field", TextFieldExample],
    ],
  },
  {
    title: "Date and Time",
    examples: [
      ["calendar", CalendarPlayground],
      ["date-field", DateFieldExample],
      ["date-picker", DatePickerExample],
      ["date-range-picker", DateRangePickerPlayground],
      ["range-calendar", RangeCalendarExample],
      ["time-field", TimeFieldPlayground],
    ],
  },
  {
    title: "Navigation",
    examples: [
      ["accordion", AccordionPlayground],
      ["breadcrumbs", BreadcrumbsPlayground],
      ["disclosure", DisclosureExample],
      ["disclosure-group", DisclosureGroupPlayground],
      ["link", LinkExample],
      ["pagination", PaginationExample],
      ["tabs", TabsPlayground],
    ],
  },
  {
    title: "Overlays",
    examples: [
      ["alert-dialog", AlertDialogPlayground],
      ["drawer", DrawerPlayground],
      ["modal", ModalExample],
      ["popover", PopoverExample],
      ["sheet", SheetPlayground],
      ["toast", ToastPlayground],
      ["tooltip", TooltipExample],
    ],
  },
  {
    title: "Collections",
    examples: [
      ["dropdown", DropdownPlayground],
      ["list-box", ListBoxExample],
      ["tag-group", TagGroupPlayground],
    ],
  },
  {
    title: "Controls",
    examples: [
      ["slider", SliderExample],
      ["switch", SwitchExample],
    ],
  },
  {
    title: "Feedback",
    examples: [
      ["alert", AlertPlayground],
      ["meter", MeterPlayground],
      ["progress-bar", ProgressBarPlayground],
      ["progress-circle", ProgressCircleExample],
      ["skeleton", SkeletonExample],
      ["spinner", SpinnerExample],
    ],
  },
  {
    title: "Layout",
    examples: [
      ["card", CardPlayground],
      ["separator", SeparatorExample],
      ["surface", SurfacePlayground],
      ["toolbar", ToolbarExample],
    ],
  },
  {
    title: "Media",
    examples: [
      ["avatar", AvatarPlayground],
      ["avatar-group", AvatarGroupPlayground],
    ],
  },
  {
    title: "Pickers",
    examples: [
      ["autocomplete", AutocompletePlayground],
      ["combo-box", ComboBoxPlayground],
      ["select", SelectPlayground],
    ],
  },
  {
    title: "Typography",
    examples: [
      ["kbd", KbdExample],
      ["typography", TypographyExample],
    ],
  },
  {
    title: "Data Display",
    examples: [
      ["badge", BadgeExample],
      ["chip", ChipPlayground],
      ["table", TablePlayground],
    ],
  },
  {
    title: "Colors",
    examples: [
      ["color-area", ColorAreaExample],
      ["color-field", ColorFieldExample],
      ["color-picker", ColorPickerPlayground],
      ["color-slider", ColorSliderExample],
      ["color-swatch", ColorSwatchExample],
      ["color-swatch-picker", ColorSwatchPickerPlayground],
    ],
  },
  {
    title: "Utilities",
    examples: [["scroll-shadow", ScrollShadowPlayground]],
  },
];

export function categoryId(title: string) {
  return "category-" + title.toLowerCase().replaceAll(" ", "-");
}

// Editing root CSS variables does not require rerendering the examples.
export default memo(function ComponentGallery() {
  return (
    <div className="grid gap-8">
      {COMPONENT_CATEGORIES.map(({ title, examples }) => (
        <section
          key={title}
          className="grid min-w-0 gap-3"
          aria-labelledby={categoryId(title)}
        >
          <h2
            id={categoryId(title)}
            tabIndex={-1}
            className="text-xl font-semibold"
          >
            {title}
          </h2>
          <div className="grid grid-cols-1 gap-4">
            {examples.map(([slug, Example]) => (
              <ComponentPlayground key={slug} slug={slug}>
                <Example />
              </ComponentPlayground>
            ))}
          </div>
        </section>
      ))}
    </div>
  );
});
