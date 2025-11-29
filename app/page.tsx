import EventCard from "@/components/EventCard";
import ExploreBtn from "@/components/ExploreBtn";
import { events } from "@/lib/constants";

const Page = () => {
  return (
    <div>
      <section id="events">
        {/* Hero Section */}
        <h1 className="text-center">Hello Baby</h1>
        <p className="text-center mt-5">
          Hackathon, Car meetups, and Free Consultation
        </p>

        <ExploreBtn />

        {/* Events Section */}
        <div className="mt-20 space-y-7">
          <h3>Featured Events</h3>
          <ul className="events list-none">
            {events.map((event) => (
              <li key={event.title}>
                <EventCard {...event} />
              </li>
            ))}
          </ul>
        </div>
      </section>
    </div>
  );
};

export default Page;
