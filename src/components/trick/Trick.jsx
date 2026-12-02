import { motion, useMotionValue, animate } from "motion/react";
import "./Trick.css";
import { images } from "../../images";
import { API_BASE_URL } from "../../config";

const Trick = ({ item, onClick }) => {
    const x = useMotionValue(0);
    const y = useMotionValue(0);
    const rotate = useMotionValue(0);
    const scale = useMotionValue(1);

    const handleHoverStart = () => {
        animate(x, 0, { type: "spring", velocity: 200 });
        animate(y, 0, { type: "spring", velocity: -150 });
        animate(rotate, 0, { type: "spring", velocity: 300 });
        animate(scale, 1, { type: "spring", stiffness: 400, damping: 10 });
    };

    return (
        <motion.article
            className="trick"
            onHoverStart={handleHoverStart}
            style={{ x, y, rotate, scale }}
            onClick={onClick}
        >
            <img
                className="trick-img"
                src={images[item.img_name] || `${API_BASE_URL}/images/${item.img_name}`}
                alt={item.title}
            />
            <div className="trick-body">
                <div className="trick-head">
                    <h3>{item.title}</h3>
                    <span className="tag">{item.tag1}</span>
                </div>
                <span className="tag">{item.tag2}</span>
                <p className="trick-desc">{item.description}</p>
            </div>
        </motion.article>
    );
};

export default Trick;