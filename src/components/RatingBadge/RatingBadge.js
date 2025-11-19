// Copyright (C) 2017-2025 Smart code 203358507

const React = require('react');
const PropTypes = require('prop-types');
const classnames = require('classnames');
const { default: Icon } = require('@stremio/stremio-icons/react');
const styles = require('./styles');

// Rating source configurations
const RATING_SOURCES = {
    imdb: {
        icon: 'imdb',
        label: 'IMDb',
        color: '#F5C518',
        maxValue: 10,
        format: (value) => value?.toFixed?.(1) || value
    },
    rottenTomatoes: {
        icon: 'tomato',
        label: 'RT',
        color: '#FA320A',
        maxValue: 100,
        format: (value) => `${value}%`,
        isFresh: (value) => value >= 60
    },
    metacritic: {
        icon: 'metacritic',
        label: 'MC',
        color: '#FFCC33',
        maxValue: 100,
        format: (value) => value
    },
    tmdb: {
        icon: 'star',
        label: 'TMDb',
        color: '#01D277',
        maxValue: 10,
        format: (value) => value?.toFixed?.(1) || value
    },
    trakt: {
        icon: 'trakt',
        label: 'Trakt',
        color: '#ED1C24',
        maxValue: 100,
        format: (value) => `${value}%`
    }
};

const RatingBadge = React.memo(({ className, ratings, maxRatings = 3 }) => {
    const visibleRatings = React.useMemo(() => {
        if (!ratings || typeof ratings !== 'object') {
            return [];
        }

        // Priority order for displaying ratings
        const priorityOrder = ['imdb', 'rottenTomatoes', 'metacritic', 'tmdb', 'trakt'];

        return priorityOrder
            .filter((source) => ratings[source] != null && ratings[source] !== '')
            .slice(0, maxRatings)
            .map((source) => ({
                source,
                value: ratings[source],
                config: RATING_SOURCES[source]
            }));
    }, [ratings, maxRatings]);

    if (visibleRatings.length === 0) {
        return null;
    }

    return (
        <div className={classnames(className, styles['rating-badge-container'])}>
            {visibleRatings.map(({ source, value, config }) => (
                <div
                    key={source}
                    className={styles['rating-item']}
                    title={`${config.label}: ${config.format(value)}`}
                >
                    <Icon
                        className={styles['rating-icon']}
                        name={config.icon}
                        style={{ color: config.color }}
                    />
                    <span className={styles['rating-value']}>
                        {config.format(value)}
                    </span>
                </div>
            ))}
        </div>
    );
});

RatingBadge.displayName = 'RatingBadge';

RatingBadge.propTypes = {
    className: PropTypes.string,
    ratings: PropTypes.shape({
        imdb: PropTypes.oneOfType([PropTypes.number, PropTypes.string]),
        rottenTomatoes: PropTypes.number,
        metacritic: PropTypes.number,
        tmdb: PropTypes.number,
        trakt: PropTypes.number
    }),
    maxRatings: PropTypes.number
};

module.exports = RatingBadge;
