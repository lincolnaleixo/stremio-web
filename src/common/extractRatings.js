// Copyright (C) 2017-2025 Smart code 203358507

const CONSTANTS = require('./CONSTANTS');

/**
 * Extracts rating values from links array
 * @param {Array} links - Array of link objects with category, name, and url
 * @returns {Object} ratings object with sources as keys (imdb, rottenTomatoes, etc.)
 */
const extractRatings = (links) => {
    if (!Array.isArray(links)) {
        return null;
    }

    const ratings = {};

    links.forEach((link) => {
        if (!link || typeof link.category !== 'string' || !link.name) {
            return;
        }

        switch (link.category) {
            case CONSTANTS.IMDB_LINK_CATEGORY: {
                // IMDB rating is in format "8.5" or "8.5/10"
                const imdbMatch = String(link.name).match(/^([\d.]+)/);
                if (imdbMatch) {
                    const value = parseFloat(imdbMatch[1]);
                    if (!isNaN(value) && value >= 0 && value <= 10) {
                        ratings.imdb = value;
                    }
                }
                break;
            }
            case CONSTANTS.ROTTEN_TOMATOES_LINK_CATEGORY: {
                // Rotten Tomatoes is in format "95%" or "95"
                const rtMatch = String(link.name).match(/^(\d+)/);
                if (rtMatch) {
                    const value = parseInt(rtMatch[1], 10);
                    if (!isNaN(value) && value >= 0 && value <= 100) {
                        ratings.rottenTomatoes = value;
                    }
                }
                break;
            }
            case CONSTANTS.METACRITIC_LINK_CATEGORY: {
                // Metacritic is in format "85" or "85/100"
                const mcMatch = String(link.name).match(/^(\d+)/);
                if (mcMatch) {
                    const value = parseInt(mcMatch[1], 10);
                    if (!isNaN(value) && value >= 0 && value <= 100) {
                        ratings.metacritic = value;
                    }
                }
                break;
            }
            case CONSTANTS.TMDB_LINK_CATEGORY: {
                // TMDb rating is in format "8.5" or "85%"
                const tmdbMatch = String(link.name).match(/^([\d.]+)/);
                if (tmdbMatch) {
                    let value = parseFloat(tmdbMatch[1]);
                    // If it looks like a percentage, convert to 10-scale
                    if (value > 10) {
                        value = value / 10;
                    }
                    if (!isNaN(value) && value >= 0 && value <= 10) {
                        ratings.tmdb = value;
                    }
                }
                break;
            }
            case CONSTANTS.TRAKT_LINK_CATEGORY: {
                // Trakt rating is percentage
                const traktMatch = String(link.name).match(/^(\d+)/);
                if (traktMatch) {
                    const value = parseInt(traktMatch[1], 10);
                    if (!isNaN(value) && value >= 0 && value <= 100) {
                        ratings.trakt = value;
                    }
                }
                break;
            }
        }
    });

    // Return null if no ratings were found
    return Object.keys(ratings).length > 0 ? ratings : null;
};

module.exports = extractRatings;
