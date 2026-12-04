import { Chip } from "../../../components/Chip";
import { HorizontalList } from "../../../components/HorizontalList";
import { useSelectParam } from "../../../helpers/useSelectParams";
import "./index.css";

export const SelectedParamOptions = () => {
    const {
        selectedValues: selectedCategories,
        deselectValue: deselectCategory
    } = useSelectParam({ name: "categories" });

    const {
        selectedValues: selectedTags,
        deselectValue: deselectTag
    } = useSelectParam({ name: "tags" });

    const {
        selectedValues: selectedDossiers,
        deselectValue: deselectDossier
    } = useSelectParam({ name: "dossiers" });

    return <HorizontalList className="SelectedParamOptions">
        {selectedCategories.map((name, i) => {
            return <Chip
                key={i}
                aria-label="Remove category from filter"
                endIcon="Close"
                label={name}
                className="CategoryChip"
                onClick={_ => deselectCategory({ value: name })} />
        })}

        {selectedTags.map((name, i) => {
            return <Chip
                key={i}
                aria-label="Remove tag from filter"
                endIcon="Close"
                label={`#${name}`}
                onClick={_ => deselectTag({ value: name })} />
        })}

        {selectedDossiers.map((title, i) => {
            return <Chip
                key={i}
                endIcon="Close"
                aria-label="Remove dossier from filter"
                label={title}
                className="DossierChip"
                onClick={_ => deselectDossier({ value: title })} />
        })}

    </HorizontalList>
}