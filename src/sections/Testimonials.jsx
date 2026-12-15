import Marquee from "../components/Marquee";
import { reviews } from "../constants";

const firstRow = reviews.slice(0, reviews.length / 2);
const secondRow = reviews.slice(reviews.length / 2);

const ReviewCard = ({
    img,
    name,
    username,
    body,
}) => {
    return (
        <figure className="well relative h-full w-64 sm:w-72 overflow-hidden p-4 text-left">
            <div className="flex flex-row items-center gap-3">
                <img
                    className="rounded-full bg-paper-3"
                    width="32"
                    height="32"
                    loading="lazy"
                    alt=""
                    src={img}
                />
                <div className="flex flex-col">
                    <figcaption className="text-base font-semibold leading-tight text-ink">
                        {name}
                    </figcaption>
                    <p className="text-sm text-muted">{username}</p>
                </div>
            </div>
            <blockquote className="mt-3 text-sm leading-relaxed text-ink-2">
                {body}
            </blockquote>
        </figure>
    );
};

export default function Testimonials() {
    return (
        <section className="items-start mt-25 md:mt-35 c-space">
            <h2 className="text-heading">What Teammates Say</h2>
            <div className="relative mt-12 flex w-full flex-col items-center justify-center overflow-clip">
                <Marquee pauseOnHover className="[--duration:20s]">
                    {firstRow.map((review) => (
                        <ReviewCard key={review.username} {...review} />
                    ))}
                </Marquee>
                <Marquee reverse pauseOnHover className="[--duration:20s]">
                    {secondRow.map((review) => (
                        <ReviewCard key={review.username} {...review} />
                    ))}
                </Marquee>
                <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-y-0 left-0 w-12 sm:w-1/6 bg-linear-to-r from-paper to-transparent motion-reduce:hidden"
                />
                <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-y-0 right-0 w-12 sm:w-1/6 bg-linear-to-l from-paper to-transparent motion-reduce:hidden"
                />
            </div>
        </section>
    );
}