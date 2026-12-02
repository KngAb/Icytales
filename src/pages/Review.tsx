import React from "react";
import PageHeader from "../components/common/PageHeader";
import Reviews from "../components/Pages/Review/Reviews";

const Review = () => {
	return (
		<>
			<PageHeader
				title="Review"
				currentPage="Review"
			/>
			<Reviews />
		</>
	);
};

export default Review;
