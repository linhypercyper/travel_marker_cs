import { useMemo, useState } from "react";
import type { AddTripInput } from "../../domain/models/trip-entry";
import type { CountryCode } from "../../domain/models/country";
import { COUNTRIES } from "../map/countries";

interface TripFormProps {
  countryCode?: CountryCode;
  onSubmit: (input: AddTripInput) => void;
}

interface TripFormData {
  startDate: string;
  endDate: string;
  rating: string;
  notes: string;
}

const INITIAL_FORM_DATA: TripFormData = {
  startDate: "",
  endDate: "",
  rating: "",
  notes: "",
};

export function TripForm({ countryCode, onSubmit }: TripFormProps) {
  const [formData, setFormData] = useState<TripFormData>(INITIAL_FORM_DATA);
  const [error, setError] = useState<string | undefined>();

  const selectedCountry = useMemo(
    () => COUNTRIES.find((country) => country.code === countryCode),
    [countryCode]
  );

  function updateField<K extends keyof TripFormData>(field: K, value: TripFormData[K]) {
    setFormData((prev) => ({ ...prev, [field]: value }));
    setError(undefined);
  }

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (!countryCode || !selectedCountry) {
      setError("Please select a valid country first.");
      return;
    }

    if (!formData.startDate) {
      setError("Trip start date is required.");
      return;
    }

    if (formData.endDate && formData.endDate < formData.startDate) {
      setError("Trip end date must be on or after start date.");
      return;
    }

    if (formData.rating) {
      const parsedRating = Number(formData.rating);
      if (!Number.isInteger(parsedRating) || parsedRating < 1 || parsedRating > 5) {
        setError("Rating must be a whole number from 1 to 5.");
        return;
      }
    }

    onSubmit({
      countryCode,
      startDate: formData.startDate,
      endDate: formData.endDate || undefined,
      rating: formData.rating ? (Number(formData.rating) as 1 | 2 | 3 | 4 | 5) : undefined,
      notes: formData.notes.trim() ? formData.notes.trim() : undefined,
    });

    setFormData(INITIAL_FORM_DATA);
  }

  return (
    <form className="trip-form" onSubmit={handleSubmit}>
      <h3>Add Trip</h3>
      <p className="trip-form__country">{selectedCountry?.name ?? "No country selected"}</p>

      <label htmlFor="trip-start-date">Start date</label>
      <input
        id="trip-start-date"
        type="date"
        value={formData.startDate}
        onChange={(event) => updateField("startDate", event.target.value)}
      />

      <label htmlFor="trip-end-date">End date</label>
      <input
        id="trip-end-date"
        type="date"
        value={formData.endDate}
        onChange={(event) => updateField("endDate", event.target.value)}
      />

      <label htmlFor="trip-rating">Rating (1-5)</label>
      <input
        id="trip-rating"
        type="number"
        min={1}
        max={5}
        step={1}
        value={formData.rating}
        onChange={(event) => updateField("rating", event.target.value)}
      />

      <label htmlFor="trip-notes">Notes (optional)</label>
      <textarea
        id="trip-notes"
        rows={3}
        value={formData.notes}
        onChange={(event) => updateField("notes", event.target.value)}
      />

      {error && <p className="trip-form__error">{error}</p>}

      <button type="submit">Save trip</button>
    </form>
  );
}
