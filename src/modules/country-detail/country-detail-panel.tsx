import { COUNTRIES } from "../map/countries";
import type { CountryCode } from "../../domain/models/country";
import type { TripEntry } from "../../domain/models/trip-entry";

interface CountryDetailPanelProps {
  selectedCountryCode?: CountryCode;
  trips: TripEntry[];
  onAddTripClick: () => void;
}

function formatDate(date: string | undefined): string {
  if (!date) {
    return "-";
  }

  const formatted = new Date(date).toLocaleDateString();
  return formatted === "Invalid Date" ? date : formatted;
}

export function CountryDetailPanel({
  selectedCountryCode,
  trips,
  onAddTripClick,
}: CountryDetailPanelProps) {
  if (!selectedCountryCode) {
    return (
      <aside className="detail-panel">
        <h2>Country Detail</h2>
        <p>Select a country on the map to see details.</p>
      </aside>
    );
  }

  const country = COUNTRIES.find((item) => item.code === selectedCountryCode);
  const countryTrips = trips.filter((trip) => trip.countryCode === selectedCountryCode);
  const tripCount = countryTrips.length;
  const ratedTrips = countryTrips.filter((trip) => typeof trip.rating === "number");
  const averageRating =
    ratedTrips.length > 0
      ? (ratedTrips.reduce((sum, trip) => sum + (trip.rating ?? 0), 0) / ratedTrips.length).toFixed(1)
      : "-";
  const mostRecentTripStartDate =
    countryTrips.length > 0
      ? [...countryTrips]
          .sort((a, b) => new Date(b.startDate).getTime() - new Date(a.startDate).getTime())[0]
          .startDate
      : undefined;
  const isVisited = tripCount > 0;

  return (
    <aside className="detail-panel">
      <h2>{country?.name ?? selectedCountryCode}</h2>
      <p className="detail-panel__subtext">{country?.continent ?? "Unknown continent"}</p>

      {isVisited ? (
        <>
          <div className="detail-panel__stats">
            <div>
              <strong>{tripCount}</strong>
              <span>Total trips</span>
            </div>
            <div>
              <strong>{averageRating}</strong>
              <span>Average rating</span>
            </div>
            <div>
              <strong>{formatDate(mostRecentTripStartDate)}</strong>
              <span>Most recent trip</span>
            </div>
          </div>
          <h3>Trip History</h3>
          <ul className="trip-history">
            {[...countryTrips]
              .sort((a, b) => new Date(b.startDate).getTime() - new Date(a.startDate).getTime())
              .map((trip) => (
                <li key={trip.id}>
                  <div>
                    <strong>
                      {formatDate(trip.startDate)} - {formatDate(trip.endDate)}
                    </strong>
                    <span>Rating: {trip.rating ?? "-"}</span>
                  </div>
                  {trip.notes && <p>{trip.notes}</p>}
                </li>
              ))}
          </ul>
          <button type="button" onClick={onAddTripClick}>
            Add another trip
          </button>
        </>
      ) : (
        <>
          <p>This country is not marked as visited yet.</p>
          <div className="detail-panel__actions">
            <button type="button" onClick={onAddTripClick}>
              Mark as visited
            </button>
            <button type="button">Add to wishlist</button>
          </div>
        </>
      )}
    </aside>
  );
}
